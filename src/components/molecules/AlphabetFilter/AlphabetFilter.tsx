import { useRef, useState, type KeyboardEvent } from 'react';
import './AlphabetFilter.css';

export interface AlphabetFilterProps {
  /** Names the toolbar for screen readers, for example "Artists by first letter". */
  label: string;
  /** Rows of keys, for example one Latin and one Cyrillic row. A key is a letter or a group such as "123". */
  rows: string[][];
  /** Keys that have results. The other keys are disabled. All keys are enabled when omitted. */
  available?: string[];
  /** The selected key; null is "All". Use it when the owner keeps the state. */
  value?: string | null;
  /** The first selected key, when the filter keeps the state. */
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Text of the key that clears the filter. */
  allLabel?: string;
  /** Forces a visual state on one key for documentation. Do not use in product code. */
  'data-state'?: { key: string; state: 'hover' | 'focus' };
  className?: string;
}

const ALL = '';

/**
 * A bar of letter keys that filters a list. It is a toolbar: one key is in the tab order, the
 * arrows move between keys, Home and End go to the ends, Enter or Space selects.
 */
export function AlphabetFilter({
  label,
  rows,
  available,
  value,
  defaultValue = null,
  onChange,
  allLabel = 'All',
  'data-state': dataState,
  className,
}: AlphabetFilterProps) {
  const [ownValue, setOwnValue] = useState<string | null>(defaultValue);
  const selected = value !== undefined ? value : ownValue;
  const isEnabled = (key: string) => key === ALL || !available || available.includes(key);
  const order = [ALL, ...rows.flat()].filter(isEnabled);
  const [focusKey, setFocusKey] = useState<string>(selected ?? ALL);
  const tabStop = order.includes(focusKey) ? focusKey : (order[0] ?? ALL);
  const barRef = useRef<HTMLDivElement>(null);

  const choose = (key: string) => {
    const next = key === ALL ? null : key;
    setFocusKey(key);
    if (value === undefined) setOwnValue(next);
    if (next !== selected) onChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const position = order.indexOf(tabStop);
    const moves: Record<string, number> = {
      ArrowRight: Math.min(position + 1, order.length - 1),
      ArrowLeft: Math.max(position - 1, 0),
      Home: 0,
      End: order.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = order[moves[event.key]];
    setFocusKey(next);
    barRef.current?.querySelector<HTMLElement>(`[data-key="${CSS.escape(next)}"]`)?.focus();
  };

  const renderKey = (key: string, text: string) => (
    <button
      key={key}
      type="button"
      className={['ds-alphabet__key', key === ALL && 'ds-alphabet__key--all'].filter(Boolean).join(' ')}
      data-key={key}
      data-state={dataState?.key === key ? dataState.state : undefined}
      aria-pressed={(selected ?? ALL) === key}
      disabled={!isEnabled(key)}
      tabIndex={key === tabStop ? 0 : -1}
      onClick={() => choose(key)}
    >
      {text}
    </button>
  );

  return (
    <div
      ref={barRef}
      role="toolbar"
      aria-label={label}
      className={['ds-alphabet', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      {renderKey(ALL, allLabel)}
      <div className="ds-alphabet__rows">
        {rows.map((row) => (
          <div key={row.join('')} className="ds-alphabet__row">
            {row.map((key) => renderKey(key, key))}
          </div>
        ))}
      </div>
    </div>
  );
}
