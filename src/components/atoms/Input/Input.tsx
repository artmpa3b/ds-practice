import { useId, type InputHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon';
import './Input.css';

export type InputSize = 'small' | 'medium' | 'large';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Every field has a label. Use `hideLabel` when the design shows none (a search field). */
  label: string;
  hideLabel?: boolean;
  /** Help under the field. An error replaces it. */
  hint?: string;
  /** Error text. Marks the field invalid. */
  error?: string;
  /** Icon at the start of the field. */
  icon?: IconName;
  /** small 32 px for dense forms and cards, medium 40 px, large 48 px. */
  size?: InputSize;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

/** A one-line text field with a label, help and an error. */
export function Input({
  label,
  hideLabel = false,
  hint,
  error,
  icon,
  size = 'medium',
  id,
  className,
  disabled,
  'data-state': dataState,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;
  const classes = ['ds-input', `ds-input--${size}`, error && 'ds-input--error', className].filter(Boolean).join(' ');

  return (
    <div className={classes} data-state={dataState} data-disabled={disabled || undefined}>
      <label htmlFor={inputId} className={hideLabel ? 'ds-visually-hidden' : 'ds-input__label'}>
        {label}
      </label>
      <div className="ds-input__control">
        {icon && <Icon name={icon} size="small" className="ds-input__icon" />}
        <input
          {...rest}
          id={inputId}
          disabled={disabled}
          className="ds-input__field"
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
        />
      </div>
      {message && (
        <p id={messageId} className={error ? 'ds-input__message ds-input__message--error' : 'ds-input__message'}>
          {error && <Icon name="alert" size="small" />}
          {message}
        </p>
      )}
    </div>
  );
}
