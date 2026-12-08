import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon';
import './Rating.css';

export type RatingSize = 'small' | 'medium';

export interface RatingProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The score. Rounds to a whole star and stays between 0 and `max`. */
  value: number;
  max?: number;
  /** small 16 px stars for cards, medium 20 px for product pages. */
  size?: RatingSize;
  /** Read by screen readers instead of the default "Rated 4 out of 5". */
  label?: string;
}

/** A read-only star score. Filled and empty stars differ in shape, not only in colour. */
export function Rating({ value, max = 5, size = 'small', label, className, ...rest }: RatingProps) {
  const filled = Math.min(max, Math.max(0, Math.round(value)));
  const classes = ['ds-rating', `ds-rating--${size}`, className].filter(Boolean).join(' ');

  return (
    <span {...rest} role="img" aria-label={label ?? `Rated ${filled} out of ${max}`} className={classes}>
      {Array.from({ length: max }, (_, i) => (
        <Icon
          key={i}
          name={i < filled ? 'star-filled' : 'star'}
          size={size}
          className={i < filled ? 'ds-rating__star ds-rating__star--filled' : 'ds-rating__star'}
        />
      ))}
    </span>
  );
}
