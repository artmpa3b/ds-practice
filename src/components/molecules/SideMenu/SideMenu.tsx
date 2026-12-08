import { useId, type MouseEvent } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './SideMenu.css';

export interface SideMenuItem {
  id: string;
  label: string;
  href: string;
  icon?: IconName;
  /** A number after the label, for example the products in this section. */
  count?: number;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface SideMenuProps {
  /** The caption above the list. It also names the navigation for screen readers. */
  title: string;
  items: SideMenuItem[];
  /** The id of the page the person is on. */
  current?: string;
  /** Called on a click, for example to route in the app without a page load. */
  onItemClick?: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/** Section navigation at the side of a page. The current page is yellow and points at the content. */
export function SideMenu({ title, items, current, onItemClick, className }: SideMenuProps) {
  const titleId = useId();

  return (
    <nav aria-labelledby={titleId} className={['ds-side-menu', className].filter(Boolean).join(' ')}>
      <h2 id={titleId} className="ds-side-menu__title">
        {title}
      </h2>
      <ul className="ds-side-menu__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className="ds-side-menu__link"
              aria-current={item.id === current ? 'page' : undefined}
              data-state={item['data-state']}
              onClick={onItemClick ? (event) => onItemClick(item.id, event) : undefined}
            >
              {item.icon && <Icon name={item.icon} size="small" />}
              <span className="ds-side-menu__label">{item.label}</span>
              {item.count !== undefined && <span className="ds-side-menu__count">{item.count}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
