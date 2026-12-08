import { useId } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './PaymentOptions.css';

export interface PaymentOption {
  value: string;
  label: string;
  description: string;
  icon: IconName;
  disabled?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface PaymentOptionsProps {
  /** The question the tiles answer, for example "Choose a payment method". */
  legend: string;
  hideLegend?: boolean;
  options: PaymentOption[];
  /** The selected value, or null when nothing is selected yet. */
  value: string | null;
  onChange: (value: string) => void;
  /** Groups the radios. A unique name is made when it is not set. */
  name?: string;
  className?: string;
}

/** Payment methods as tiles. Each tile is one large radio: the whole tile is the click target. */
export function PaymentOptions({ legend, hideLegend = false, options, value, onChange, name, className }: PaymentOptionsProps) {
  const autoName = useId();
  const group = name ?? autoName;

  return (
    <fieldset className={['ds-payment-options', className].filter(Boolean).join(' ')}>
      <legend className={hideLegend ? 'ds-visually-hidden' : 'ds-payment-options__legend'}>{legend}</legend>
      <div className="ds-payment-options__grid">
        {options.map((option) => {
          const id = `${group}-${option.value}`;

          return (
            <label
              key={option.value}
              className="ds-payment-option"
              data-state={option['data-state']}
              data-disabled={option.disabled || undefined}
            >
              <input
                type="radio"
                className="ds-payment-option__input"
                name={group}
                value={option.value}
                checked={value === option.value}
                disabled={option.disabled}
                aria-labelledby={`${id}-label`}
                aria-describedby={`${id}-description`}
                onChange={() => onChange(option.value)}
              />
              <Icon name={option.icon} size="large" className="ds-payment-option__icon" />
              <span className="ds-payment-option__text">
                <span id={`${id}-label`} className="ds-payment-option__label">
                  {option.label}
                </span>
                <span id={`${id}-description`} className="ds-payment-option__description">
                  {option.description}
                </span>
              </span>
              <span className="ds-payment-option__radio" aria-hidden="true">
                <span className="ds-payment-option__dot" />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
