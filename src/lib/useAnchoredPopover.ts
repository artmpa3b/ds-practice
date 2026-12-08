import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const GAP = 4;
const VIEWPORT_MARGIN = 8;

/** Puts the popover under the anchor, or above it when there is no room below, and keeps it inside the viewport. */
function place(anchor: HTMLElement, popover: HTMLElement) {
  const a = anchor.getBoundingClientRect();
  popover.style.minWidth = `${a.width}px`;
  const p = popover.getBoundingClientRect();

  const below = a.bottom + GAP;
  const above = a.top - GAP - p.height;
  const fitsBelow = below + p.height <= window.innerHeight - VIEWPORT_MARGIN;
  const top = fitsBelow || above < VIEWPORT_MARGIN ? below : above;
  const left = Math.max(VIEWPORT_MARGIN, Math.min(a.left, window.innerWidth - p.width - VIEWPORT_MARGIN));

  popover.style.top = `${top}px`;
  popover.style.left = `${left}px`;
}

/**
 * An `auto` popover tied to a button. The browser gives the top layer, closing on an outside click
 * and on Escape, and the button toggle. This hook adds the position and the open state.
 */
export function useAnchoredPopover<A extends HTMLButtonElement = HTMLButtonElement, P extends HTMLElement = HTMLElement>(
  onToggle?: (open: boolean, popover: P) => void,
) {
  const anchorRef = useRef<A>(null);
  const popoverRef = useRef<P>(null);
  const [open, setOpen] = useState(false);
  const onToggleRef = useRef(onToggle);

  useLayoutEffect(() => {
    onToggleRef.current = onToggle;
  });

  // The invoker link lets a click on the button toggle the popover instead of closing and reopening it.
  useEffect(() => {
    const anchor = anchorRef.current;
    const popover = popoverRef.current;
    if (!anchor || !popover) return;
    anchor.popoverTargetElement = popover;
    anchor.popoverTargetAction = 'toggle';

    const handleToggle = (event: Event) => {
      const isOpen = (event as ToggleEvent).newState === 'open';
      if (isOpen) place(anchor, popover);
      setOpen(isOpen);
      onToggleRef.current?.(isOpen, popover as P);
    };
    popover.addEventListener('toggle', handleToggle);

    return () => popover.removeEventListener('toggle', handleToggle);
  }, []);

  useEffect(() => {
    if (!open) return;
    const reposition = () => {
      if (anchorRef.current && popoverRef.current) place(anchorRef.current, popoverRef.current);
    };
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);

    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  }, [open]);

  const show = useCallback(() => {
    if (!popoverRef.current?.matches(':popover-open')) popoverRef.current?.showPopover();
  }, []);
  const hide = useCallback(() => {
    if (popoverRef.current?.matches(':popover-open')) popoverRef.current.hidePopover();
  }, []);

  return { anchorRef, popoverRef, open, show, hide };
}
