import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';
import './Link.css';

export type LinkVariant = 'default' | 'subtle';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** `default` is a coloured link in text. `subtle` keeps the text colour and shows a dashed line (city, cart). */
  variant?: LinkVariant;
  /** Opens in a new tab, shows an icon and tells screen readers about it. */
  external?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  children: ReactNode;
}

/** Navigation to another page or place. For an action on this page, use a Button. */
export function Link({ variant = 'default', external = false, className, children, target, rel, ...rest }: LinkProps) {
  const classes = ['ds-link', `ds-link--${variant}`, className].filter(Boolean).join(' ');

  return (
    <a
      {...rest}
      className={classes}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
    >
      {children}
      {external && (
        <>
          <Icon name="external-link" size="small" className="ds-link__icon" />
          <span className="ds-visually-hidden"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
