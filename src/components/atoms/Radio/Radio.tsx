import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon';
import './Radio.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  children: ReactNode;
}

/** One choice from a set. Put radios in a RadioGroup and give them the same `name`. */
export function Radio({ className, children, 'data-state': dataState, disabled, ...rest }: RadioProps) {
  const classes = ['ds-radio', className].filter(Boolean).join(' ');

  return (
    <label className={classes} data-state={dataState} data-disabled={disabled || undefined}>
      <input {...rest} type="radio" disabled={disabled} className="ds-radio__input" />
      <span className="ds-radio__circle" aria-hidden="true">
        <span className="ds-radio__dot" />
      </span>
      <span className="ds-radio__label">{children}</span>
    </label>
  );
}

export interface RadioGroupProps {
  /** The question the radios answer. Screen readers read it before each option. */
  legend: string;
  hideLegend?: boolean;
  /** Error text, for example when no option is selected. */
  error?: string;
  /** Lays the options out in a row instead of a column. */
  inline?: boolean;
  className?: string;
  children: ReactNode;
}

/** A labelled set of radios. The fieldset and legend give the set its name. */
export function RadioGroup({ legend, hideLegend = false, error, inline = false, className, children }: RadioGroupProps) {
  const errorId = useId();
  const classes = ['ds-radio-group', inline && 'ds-radio-group--inline', error && 'ds-radio-group--error', className]
    .filter(Boolean)
    .join(' ');

  return (
    <fieldset className={classes} aria-describedby={error ? errorId : undefined}>
      <legend className={hideLegend ? 'ds-visually-hidden' : 'ds-radio-group__legend'}>{legend}</legend>
      <div className="ds-radio-group__options">{children}</div>
      {error && (
        <p id={errorId} className="ds-radio-group__error">
          <Icon name="alert" size="small" />
          {error}
        </p>
      )}
    </fieldset>
  );
}
