import { useId, useRef, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { useAnchoredPopover } from '../../../lib/useAnchoredPopover';
import { Menu, type MenuItem } from './Menu';
import './DropdownMenu.css';

/** Props to spread on the trigger. The trigger must be a `<button>` (or the Button atom). */
export interface DropdownTriggerProps {
  ref: Ref<HTMLButtonElement>;
  id: string;
  'aria-haspopup': 'menu';
  'aria-expanded': boolean;
  'aria-controls': string;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export interface DropdownMenuProps {
  items: MenuItem[];
  onSelect: (id: string) => void;
  /** Renders the button that opens the menu. Spread the props on it. */
  renderTrigger: (props: DropdownTriggerProps) => ReactNode;
}

/**
 * A button that opens a list of actions. Click, Enter, Space or Arrow Down opens it on the first item,
 * Arrow Up on the last. Escape and a choice return focus to the button. An outside click closes it.
 */
export function DropdownMenu({ items, onSelect, renderTrigger }: DropdownMenuProps) {
  const triggerId = useId();
  const menuId = useId();
  const focusOnOpen = useRef<'first' | 'last'>('first');

  const { anchorRef, popoverRef, open, show, hide } = useAnchoredPopover<HTMLButtonElement, HTMLDivElement>((isOpen, popover) => {
    if (!isOpen) return;
    const enabled = popover.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])');
    const target = focusOnOpen.current === 'last' ? enabled[enabled.length - 1] : enabled[0];
    target?.focus();
    focusOnOpen.current = 'first';
  });

  const close = (returnFocus: boolean) => {
    hide();
    if (returnFocus) anchorRef.current?.focus();
  };

  const trigger: DropdownTriggerProps = {
    ref: anchorRef,
    id: triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': menuId,
    onKeyDown: (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        focusOnOpen.current = event.key === 'ArrowUp' ? 'last' : 'first';
        show();
      }
    },
  };

  return (
    <>
      {renderTrigger(trigger)}
      <div ref={popoverRef} popover="auto" className="ds-dropdown-menu">
        <Menu
          id={menuId}
          aria-labelledby={triggerId}
          items={items}
          onSelect={(id) => {
            close(true);
            onSelect(id);
          }}
          onDismiss={(reason) => close(reason === 'escape')}
        />
      </div>
    </>
  );
}
