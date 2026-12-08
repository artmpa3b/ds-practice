import type { ComponentProps, ReactNode } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './FilterChip.css';

export type FilterChipSize = 'medium' | 'large';

export interface FilterChipProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The filter is on. A toggle chip reports it with `aria-pressed`; a menu chip shows it with the label. */
  selected?: boolean;
  /** Shows a chevron. Use it as the trigger of a DropdownMenu. */
  hasMenu?: boolean;
  icon?: IconName;
  /** medium 40 px, large 48 px for the catalog filter bar. */
  size?: FilterChipSize;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  children: ReactNode;
}

/** A pill that turns a filter on and off, or opens the list of values for one filter. */
export function FilterChip({
  selected = false,
  hasMenu = false,
  icon,
  size = 'medium',
  type = 'button',
  className,
  children,
  ...rest
}: FilterChipProps) {
  const classes = ['ds-filter-chip', `ds-filter-chip--${size}`, selected && 'ds-filter-chip--selected', className]
    .filter(Boolean)
    .join(' ');

  return (
    // A menu chip is a menu button, so it must not also be a toggle.
    <button {...rest} type={type} className={classes} aria-pressed={hasMenu ? undefined : selected}>
      {icon && <Icon name={icon} size="small" />}
      <span className="ds-filter-chip__label">{children}</span>
      {hasMenu && <Icon name="chevron-down" size="small" className="ds-filter-chip__chevron" />}
    </button>
  );
}

export interface FilterChipGroupProps {
  /** Read by screen readers as the name of the set. */
  label: string;
  className?: string;
  children: ReactNode;
}

/** A row of filter chips that wraps to the next line when there is no room. */
export function FilterChipGroup({ label, className, children }: FilterChipGroupProps) {
  return (
    <div role="group" aria-label={label} className={['ds-filter-chip-group', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
