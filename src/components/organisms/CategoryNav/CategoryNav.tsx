import type { MouseEvent } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './CategoryNav.css';

export interface CategoryNavItem {
  id: string;
  label: string;
  href: string;
  icon?: IconName;
  /** Yellow text for sections the store wants to stand out, for example preorders and promotions. */
  highlight?: boolean;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface CategoryNavProps {
  items: CategoryNavItem[];
  /** The id of the section the person is in. */
  current?: string;
  /** Names the navigation for screen readers. */
  label?: string;
  onItemClick?: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/** The dark bar of catalog sections under the header. The items share the width; a narrow screen scrolls it. */
export function CategoryNav({ items, current, label = 'Catalog', onItemClick, className }: CategoryNavProps) {
  return (
    <nav aria-label={label} className={['ds-category-nav', className].filter(Boolean).join(' ')}>
      <ul className="ds-category-nav__list">
        {items.map((item) => (
          <li key={item.id} className="ds-category-nav__item">
            <a
              href={item.href}
              className={['ds-category-nav__link', item.highlight && 'ds-category-nav__link--highlight'].filter(Boolean).join(' ')}
              aria-current={item.id === current ? 'page' : undefined}
              data-state={item['data-state']}
              onClick={onItemClick ? (event) => onItemClick(item.id, event) : undefined}
            >
              {item.icon && <Icon name={item.icon} size="medium" />}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
