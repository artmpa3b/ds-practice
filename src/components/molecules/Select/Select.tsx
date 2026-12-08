import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { useAnchoredPopover } from '../../../lib/useAnchoredPopover';
import { Icon } from '../../atoms/Icon';
import './Select.css';

export type SelectSize = 'small' | 'medium';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Every select has a label. Use `hideLabel` when the design shows none (a product card). */
  label: string;
  hideLabel?: boolean;
  options: SelectOption[];
  /** The selected value, when the owner keeps the state. */
  value?: string;
  /** The first selected value, when the select keeps the state. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Text when no option is selected. */
  placeholder?: string;
  /** small 32 px for cards, medium 40 px for forms. */
  size?: SelectSize;
  hint?: string;
  error?: string;
  disabled?: boolean;
  /** Sends the value with a form, like a native select. */
  name?: string;
  className?: string;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

const TYPEAHEAD_RESET_MS = 500;

/**
 * Picks one value from a list. Focus stays on the field; the list shows the active option with
 * `aria-activedescendant`. Arrows, Home, End and the first letters move; Enter, Space and Tab choose.
 */
export function Select({
  label,
  hideLabel = false,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select',
  size = 'medium',
  hint,
  error,
  disabled = false,
  name,
  className,
  'data-state': dataState,
}: SelectProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const messageId = `${id}-message`;
  const optionId = (index: number) => `${id}-option-${index}`;

  const [ownValue, setOwnValue] = useState(defaultValue);
  const selected = value !== undefined ? value : ownValue;
  const selectedIndex = options.findIndex((o) => o.value === selected);
  const [activeIndex, setActiveIndex] = useState(-1);
  const typeahead = useRef({ text: '', timer: 0 });

  const enabled = options.flatMap((o, i) => (o.disabled ? [] : [i]));
  const firstEnabled = enabled[0] ?? -1;
  const lastEnabled = enabled[enabled.length - 1] ?? -1;

  const { anchorRef, popoverRef, open, show, hide } = useAnchoredPopover<HTMLButtonElement, HTMLUListElement>(
    (isOpen) => {
      // Opening with a click starts on the selected option; the keys set their own start before opening.
      setActiveIndex((current) => (!isOpen ? -1 : current >= 0 ? current : selectedIndex >= 0 ? selectedIndex : firstEnabled));
    },
  );

  const activeId = open && activeIndex >= 0 ? optionId(activeIndex) : undefined;

  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  const activate = setActiveIndex;

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    if (value === undefined) setOwnValue(option.value);
    if (option.value !== selected) onChange?.(option.value);
  };

  const openAt = (index: number) => {
    setActiveIndex(index);
    show();
  };

  const step = (from: number, direction: 1 | -1) => {
    const position = enabled.indexOf(from);
    if (position === -1) return direction === 1 ? firstEnabled : lastEnabled;

    return enabled[Math.min(enabled.length - 1, Math.max(0, position + direction))];
  };

  const findByText = (key: string) => {
    window.clearTimeout(typeahead.current.timer);
    typeahead.current.text += key.toLowerCase();
    typeahead.current.timer = window.setTimeout(() => (typeahead.current.text = ''), TYPEAHEAD_RESET_MS);
    const start = activeIndex >= 0 ? activeIndex : selectedIndex;
    // One repeated letter cycles through the options that start with it.
    const query = typeahead.current.text;
    const single = [...query].every((c) => c === query[0]);
    const ordered = [...enabled.filter((i) => i > start), ...enabled.filter((i) => i <= start)];

    return (
      ordered.find((i) => options[i].label.toLowerCase().startsWith(query)) ??
      (single ? ordered.find((i) => options[i].label.toLowerCase().startsWith(query[0])) : undefined)
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    const current = activeIndex >= 0 ? activeIndex : selectedIndex;

    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
        event.preventDefault();
        openAt(current >= 0 ? current : firstEnabled);
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        openAt(key === 'Home' ? firstEnabled : lastEnabled);
      } else if (key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const found = findByText(key);
        if (found !== undefined) openAt(found);
      }

      return;
    }

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (event.altKey) {
        choose(current);
        hide();
      } else {
        activate(step(current, key === 'ArrowDown' ? 1 : -1));
      }
    } else if (key === 'Home' || key === 'End') {
      event.preventDefault();
      activate(key === 'Home' ? firstEnabled : lastEnabled);
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      choose(current);
      hide();
    } else if (key === 'Escape') {
      event.preventDefault();
      hide();
    } else if (key === 'Tab') {
      choose(current);
      hide();
    } else if (key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const found = findByText(key);
      if (found !== undefined) activate(found);
    }
  };

  const message = error ?? hint;
  const classes = ['ds-select', `ds-select--${size}`, error && 'ds-select--error', className].filter(Boolean).join(' ');
  const selectedOption = options[selectedIndex];

  return (
    <div className={classes} data-state={dataState} data-disabled={disabled || undefined}>
      <span id={labelId} className={hideLabel ? 'ds-visually-hidden' : 'ds-select__label'}>
        {label}
      </span>
      <button
        ref={anchorRef}
        type="button"
        role="combobox"
        className="ds-select__control"
        disabled={disabled}
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        onKeyDown={handleKeyDown}
        onBlur={() => hide()}
      >
        <span className={selectedOption ? 'ds-select__value' : 'ds-select__value ds-select__value--placeholder'}>
          {selectedOption?.label ?? placeholder}
        </span>
        <Icon name="chevron-down" size="small" className="ds-select__chevron" />
      </button>
      <ul ref={popoverRef} id={listId} popover="auto" role="listbox" aria-labelledby={labelId} className="ds-select__list">
        {options.map((option, index) => (
          // Focus stays on the field, so the options take pointer input only.
          // oxlint-disable-next-line jsx-a11y/click-events-have-key-events
          <li
            key={option.value}
            id={optionId(index)}
            role="option"
            aria-selected={index === selectedIndex}
            aria-disabled={option.disabled || undefined}
            className="ds-select__option"
            data-active={index === activeIndex || undefined}
            // Keeps focus on the field when an option is pressed.
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => !option.disabled && setActiveIndex(index)}
            onClick={() => {
              if (option.disabled) return;
              choose(index);
              hide();
              anchorRef.current?.focus();
            }}
          >
            <span className="ds-select__option-label">{option.label}</span>
            {index === selectedIndex && <Icon name="check" size="small" className="ds-select__check" />}
          </li>
        ))}
      </ul>
      {name && <input type="hidden" name={name} value={selected ?? ''} />}
      {message && (
        <p id={messageId} className={error ? 'ds-select__message ds-select__message--error' : 'ds-select__message'}>
          {error && <Icon name="alert" size="small" />}
          {message}
        </p>
      )}
    </div>
  );
}
