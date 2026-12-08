import { icons, type IconName } from './icons';
import './Icon.css';

export type IconSize = 'small' | 'medium' | 'large';

export interface IconProps {
  /** Icon from the system set (Tabler). */
  name: IconName;
  /** small 16 px, medium 20 px, large 24 px. The line width stays the same. */
  size?: IconSize;
  /** Text for screen readers. Without it the icon is decorative and hidden from them. */
  label?: string;
  className?: string;
}

/** A system icon. Its colour follows the surrounding text. */
export function Icon({ name, size = 'medium', label, className }: IconProps) {
  const Svg = icons[name];
  const classes = ['ds-icon', `ds-icon--${size}`, className].filter(Boolean).join(' ');

  return (
    <Svg
      className={classes}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    />
  );
}
