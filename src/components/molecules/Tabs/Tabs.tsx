import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './Tabs.css';

export type TabsVariant = 'bar' | 'link';

export interface TabItem {
  value: string;
  label: string;
  icon?: IconName;
  /** A number after the label, for example the results in this section. */
  count?: number;
  disabled?: boolean;
  content: ReactNode;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface TabsProps {
  /** Names the tab list for screen readers. */
  label: string;
  items: TabItem[];
  /** The open tab, when the owner keeps the state. */
  value?: string;
  /** The first open tab, when Tabs keeps the state. The first enabled tab when omitted. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** bar: the dark section bar. link: text tabs inside a card. */
  variant?: TabsVariant;
  /** The bar tabs share the full width equally. */
  fullWidth?: boolean;
  className?: string;
}

/**
 * Sections of one page. One tab is in the tab order; the arrows move between tabs and open them
 * at once, Home and End go to the ends. Disabled tabs are skipped.
 */
export function Tabs({
  label,
  items,
  value,
  defaultValue,
  onChange,
  variant = 'bar',
  fullWidth = false,
  className,
}: TabsProps) {
  const id = useId();
  const tabId = (v: string) => `${id}-tab-${v}`;
  const panelId = (v: string) => `${id}-panel-${v}`;
  const listRef = useRef<HTMLDivElement>(null);

  const enabled = items.filter((i) => !i.disabled).map((i) => i.value);
  const [ownValue, setOwnValue] = useState(defaultValue ?? enabled[0]);
  const current = value !== undefined ? value : ownValue;

  const select = (next: string) => {
    if (value === undefined) setOwnValue(next);
    if (next !== current) onChange?.(next);
    listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(tabId(next))}`)?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const position = enabled.indexOf(current);
    const moves: Record<string, number> = {
      ArrowRight: (position + 1) % enabled.length,
      ArrowLeft: (position - 1 + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    if (!(event.key in moves) || enabled.length === 0) return;
    event.preventDefault();
    select(enabled[moves[event.key]]);
  };

  const classes = ['ds-tabs', `ds-tabs--${variant}`, fullWidth && 'ds-tabs--full-width', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div ref={listRef} role="tablist" aria-label={label} className="ds-tabs__list" onKeyDown={handleKeyDown}>
        {items.map((item) => {
          const selected = item.value === current;

          return (
            <button
              key={item.value}
              id={tabId(item.value)}
              type="button"
              role="tab"
              className="ds-tabs__tab"
              aria-selected={selected}
              aria-controls={panelId(item.value)}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              data-state={item['data-state']}
              onClick={() => select(item.value)}
            >
              {item.icon && <Icon name={item.icon} size="small" />}
              {item.label}
              {item.count !== undefined && <span className="ds-tabs__count">({item.count})</span>}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.value}
          id={panelId(item.value)}
          role="tabpanel"
          aria-labelledby={tabId(item.value)}
          className="ds-tabs__panel"
          hidden={item.value !== current}
          // The panel is in the tab order, so keyboard users can reach text that has no links.
          tabIndex={0}
        >
          {item.value === current && item.content}
        </div>
      ))}
    </div>
  );
}
