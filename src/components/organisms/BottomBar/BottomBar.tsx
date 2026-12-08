import { Icon, type IconName } from '../../atoms/Icon';
import './BottomBar.css';

export interface BottomBarItem {
  id: string;
  label: string;
  icon: IconName;
  /** A number after the label, for example the viewed products. */
  count?: number;
  /**
   * Set it when the item opens a panel above the bar: the item shows a caret and tells screen
   * readers whether the panel is open. Leave it out for an item that does something else.
   */
  expanded?: boolean;
  /** The id of the panel the item opens. */
  controls?: string;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface BottomBarProps {
  /** Names the bar for screen readers. */
  label?: string;
  items: BottomBarItem[];
  onItemClick: (id: string) => void;
  /** Shows the yellow "back to top" button at the right end. */
  onBackToTop?: () => void;
  backToTopLabel?: string;
  className?: string;
}

/**
 * The dark bar that stays at the bottom of the window: shortcuts to viewed products, favorites and
 * help, and "back to top". Put it last in the page; it sticks while the page scrolls.
 */
export function BottomBar({
  label = 'Shortcuts',
  items,
  onItemClick,
  onBackToTop,
  backToTopLabel = 'Back to top',
  className,
}: BottomBarProps) {
  return (
    <div role="region" aria-label={label} className={['ds-bottom-bar', className].filter(Boolean).join(' ')}>
      <div className="ds-bottom-bar__inner">
        <ul className="ds-bottom-bar__list">
          {items.map((item) => (
            <li key={item.id} className="ds-bottom-bar__item">
              <button
                type="button"
                className="ds-bottom-bar__button"
                aria-expanded={item.expanded}
                aria-controls={item.controls}
                data-state={item['data-state']}
                onClick={() => onItemClick(item.id)}
              >
                <Icon name={item.icon} size="medium" />
                <span>{item.label}</span>
                {item.count !== undefined && <span className="ds-bottom-bar__count">({item.count})</span>}
                {item.expanded !== undefined && (
                  <Icon name={item.expanded ? 'chevron-down' : 'chevron-up'} size="small" className="ds-bottom-bar__caret" />
                )}
              </button>
            </li>
          ))}
        </ul>
        {onBackToTop && (
          <button type="button" className="ds-bottom-bar__top" aria-label={backToTopLabel} onClick={onBackToTop}>
            <Icon name="arrow-up" size="medium" />
          </button>
        )}
      </div>
    </div>
  );
}
