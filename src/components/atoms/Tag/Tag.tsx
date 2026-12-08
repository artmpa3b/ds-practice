import { Icon, type IconName } from '../Icon';
import './Tag.css';

export type TagTone = 'neutral' | 'accent' | 'success' | 'danger';
export type TagSize = 'small' | 'medium';

export interface TagProps {
  /** Short text: a platform, a genre, an order status. */
  children: string;
  tone?: TagTone;
  /** small 24 px, medium 32 px. */
  size?: TagSize;
  icon?: IconName;
  /** Adds a remove button (selected filters). */
  onRemove?: () => void;
  /** Forces a visual state of the remove button for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
  className?: string;
}

/** A label for a product, a status or a selected filter. Only the remove button is clickable. */
export function Tag({ children, tone = 'neutral', size = 'small', icon, onRemove, className, 'data-state': dataState }: TagProps) {
  const classes = ['ds-tag', `ds-tag--${tone}`, `ds-tag--${size}`, onRemove && 'ds-tag--removable', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {icon && <Icon name={icon} size="small" />}
      {children}
      {onRemove && (
        <button type="button" className="ds-tag__remove" onClick={onRemove} aria-label={`Remove ${children}`} data-state={dataState}>
          <Icon name="close" size="small" />
        </button>
      )}
    </span>
  );
}
