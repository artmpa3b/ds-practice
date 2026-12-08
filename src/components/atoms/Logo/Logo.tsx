import './Logo.css';

export type LogoSize = 'small' | 'medium' | 'large';

export interface LogoProps {
  /** `full` is the mark with the word, `mark` is the square alone (favicon, tight spaces). */
  variant?: 'full' | 'mark';
  /** small 24 px, medium 32 px, large 48 px high. */
  size?: LogoSize;
  className?: string;
}

/** The eStore logo. The word takes the text colour, so it works on any background. */
export function Logo({ variant = 'full', size = 'medium', className }: LogoProps) {
  const classes = ['ds-logo', `ds-logo--${size}`, className].filter(Boolean).join(' ');

  return (
    <span className={classes} role="img" aria-label="eStore">
      <span className="ds-logo__mark" aria-hidden="true">
        e
      </span>
      {variant === 'full' && (
        <span className="ds-logo__word" aria-hidden="true">
          Store
        </span>
      )}
    </span>
  );
}
