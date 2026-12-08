import type { KeyboardEvent, Ref } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './Menu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Shown, but cannot be selected, and the arrow keys skip it. */
  disabled?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface MenuProps {
  items: MenuItem[];
  onSelect: (id: string) => void;
  /** Called on Escape and on Tab, so the owner can close the menu. */
  onDismiss?: (reason: 'escape' | 'tab') => void;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  ref?: Ref<HTMLUListElement>;
  className?: string;
}

const ITEM = '[role="menuitem"]:not([aria-disabled="true"])';

/** Moves focus between the enabled items. Focus wraps at both ends. */
function moveFocus(menu: HTMLElement, to: 'next' | 'previous' | 'first' | 'last') {
  const items = [...menu.querySelectorAll<HTMLElement>(ITEM)];
  if (items.length === 0) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const index = {
    first: 0,
    last: items.length - 1,
    next: (current + 1) % items.length,
    previous: (current - 1 + items.length) % items.length,
  }[to];
  items[index].focus();
}

/** A list of actions. Only one item is in the tab order at a time: the arrow keys move between them. */
export function Menu({ items, onSelect, onDismiss, id, ref, className, ...aria }: MenuProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const keys: Record<string, 'next' | 'previous' | 'first' | 'last'> = {
      ArrowDown: 'next',
      ArrowUp: 'previous',
      Home: 'first',
      End: 'last',
    };
    if (keys[event.key]) {
      event.preventDefault();
      moveFocus(event.currentTarget, keys[event.key]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onDismiss?.('escape');
    } else if (event.key === 'Tab') {
      onDismiss?.('tab');
    }
  };

  return (
    <ul
      {...aria}
      ref={ref}
      id={id}
      role="menu"
      className={['ds-menu', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      {items.map((item) => (
        <li key={item.id} role="none">
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            className="ds-menu__item"
            data-state={item['data-state']}
            aria-disabled={item.disabled || undefined}
            onClick={() => {
              if (!item.disabled) onSelect(item.id);
            }}
          >
            {item.icon && <Icon name={item.icon} size="small" className="ds-menu__icon" />}
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
