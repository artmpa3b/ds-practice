import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Primary is the one main action on a screen. */
  variant?: ButtonVariant;
  /** Height: small 32 px, medium 40 px, large 48 px, xlarge 64 px. Use xlarge only for the final checkout action. */
  size?: ButtonSize;
  /** Shows a spinner, keeps the width, and blocks repeat clicks. */
  loading?: boolean;
  /** Icon before the label. */
  icon?: ReactNode;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  children: ReactNode;
}

/** The main clickable action. Use a link instead when it only navigates. */
export function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  icon,
  disabled,
  children,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  const classes = ['ds-button', `ds-button--${variant}`, `ds-button--${size}`, className].filter(Boolean).join(' ');

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      <span className="ds-button__content">
        {icon && <span className="ds-button__icon">{icon}</span>}
        {children}
      </span>
      {loading && <span className="ds-button__spinner" />}
    </button>
  );
}
