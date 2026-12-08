import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Some, not all, of the items below are selected. Shows a dash. */
  indeterminate?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  children: ReactNode;
}

/** An on/off choice with a label. The whole label is the click target. */
export function Checkbox({ indeterminate = false, className, children, 'data-state': dataState, disabled, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);

  // `indeterminate` exists only as a DOM property, not as an HTML attribute.
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const classes = ['ds-checkbox', className].filter(Boolean).join(' ');

  return (
    <label className={classes} data-state={dataState} data-disabled={disabled || undefined}>
      <input {...rest} ref={ref} type="checkbox" disabled={disabled} className="ds-checkbox__input" />
      <span className="ds-checkbox__box" aria-hidden="true">
        <Icon name="check" size="small" className="ds-checkbox__check" />
        <Icon name="minus" size="small" className="ds-checkbox__dash" />
      </span>
      <span className="ds-checkbox__label">{children}</span>
    </label>
  );
}
