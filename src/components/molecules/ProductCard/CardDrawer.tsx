import type { ReactNode } from 'react';
import './CardDrawer.css';

/**
 * The dark drawer with buy actions at the bottom of a catalog card. It opens when the pointer or
 * the keyboard focus is in the card that has the `ds-card-drawer-host` class.
 */
export function CardDrawer({ children }: { children: ReactNode }) {
  return (
    <div className="ds-card-drawer">
      <div className="ds-card-drawer__inner">
        <div className="ds-card-drawer__content">{children}</div>
      </div>
    </div>
  );
}
