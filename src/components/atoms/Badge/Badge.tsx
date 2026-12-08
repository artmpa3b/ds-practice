import './Badge.css';

export type BadgeTone = 'neutral' | 'accent' | 'danger';

export interface BadgeProps {
  /** The number to show. */
  value: number;
  /** Larger numbers show as `max+`. */
  max?: number;
  tone?: BadgeTone;
  /** What the number counts, for screen readers: "6 items in favourites". */
  label?: string;
  className?: string;
}

/** A small counter next to a tab, a menu item or an icon. */
export function Badge({ value, max = 99, tone = 'neutral', label, className }: BadgeProps) {
  const classes = ['ds-badge', `ds-badge--${tone}`, className].filter(Boolean).join(' ');
  const text = value > max ? `${max}+` : String(value);

  return (
    <span className={classes}>
      <span aria-hidden={label ? true : undefined}>{text}</span>
      {label && <span className="ds-visually-hidden">{label}</span>}
    </span>
  );
}
