import { useId, type FormEvent, type ReactNode } from 'react';
import { Icon } from '../../atoms/Icon';
import { Input } from '../../atoms/Input';
import { Link } from '../../atoms/Link';
import { Logo } from '../../atoms/Logo';
import './Header.css';

export interface HeaderLink {
  label: string;
  href: string;
}

export interface HeaderUser {
  name: string;
  onLogOut: () => void;
}

export interface HeaderProps {
  /** Text links in the top bar: shops, about, news, help. */
  links?: HeaderLink[];
  /** The href of the page the person is on. Its link shows in gray and is marked as current. */
  currentHref?: string;
  /** More top bar content after the links, for example a "Menu" dropdown. */
  topExtra?: ReactNode;
  /** The delivery city. The link opens the city picker. */
  city?: { name: string; onChange: () => void };
  phone?: string;
  /** Content at the right end of the top bar, for example a promo dropdown. */
  promo?: ReactNode;
  homeHref?: string;
  searchLabel?: string;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  /** Items in the cart. The link goes to the cart page. */
  cart?: { count: number; href: string };
  /** The signed-in person. Without it the header shows the sign-in link. */
  user?: HeaderUser;
  signInHref?: string;
  className?: string;
}

const itemsText = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`;

/** The frame at the top of every page: the top bar, then the yellow brand bar with search, cart and account. */
export function Header({
  links = [],
  currentHref,
  topExtra,
  city,
  phone,
  promo,
  homeHref = '/',
  searchLabel = 'Search products',
  searchPlaceholder = 'Search products',
  onSearch,
  cart,
  user,
  signInHref = '/sign-in',
  className,
}: HeaderProps) {
  const cartLabelId = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('q');
    onSearch?.(typeof query === 'string' ? query.trim() : '');
  };

  return (
    <header className={['ds-header', className].filter(Boolean).join(' ')}>
      <div className="ds-header__band">
        <div className="ds-header__top">
          {links.length > 0 && (
            <nav aria-label="Store" className="ds-header__links">
              {links.map((link) =>
                link.href === currentHref ? (
                  <a key={link.href} href={link.href} aria-current="page" className="ds-header__link ds-header__link--current">
                    {link.label}
                  </a>
                ) : (
                  <a key={link.href} href={link.href} className="ds-header__link">
                    {link.label}
                  </a>
                ),
              )}
              {topExtra}
            </nav>
          )}

          {city && (
            <span className="ds-header__city">
              <Icon name="map-pin" size="small" />
              <span className="ds-visually-hidden">Delivery city:</span>
              <button type="button" className="ds-header__text-button" onClick={city.onChange}>
                {city.name}
                <Icon name="chevron-down" size="small" />
              </button>
            </span>
          )}

          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="ds-header__phone">
              <Icon name="phone" size="small" />
              {phone}
            </a>
          )}

          {promo && <div className="ds-header__promo">{promo}</div>}
        </div>
      </div>

      <div className="ds-header__band ds-header__band--brand">
        <div className="ds-header__brand">
          <a href={homeHref} className="ds-header__home">
            <Logo size="medium" />
            <span className="ds-visually-hidden">Home</span>
          </a>

          <form role="search" className="ds-header__search" onSubmit={submit}>
            <Input name="q" type="search" label={searchLabel} hideLabel placeholder={searchPlaceholder} icon="search" />
          </form>

          {cart && (
            <div className="ds-header__cart">
              <Icon name="cart" size="large" />
              <span className="ds-header__cart-text">
                <span id={cartLabelId} className="ds-header__caption">
                  Your cart:
                </span>
                <Link variant="subtle" href={cart.href} aria-describedby={cartLabelId}>
                  {itemsText(cart.count)}
                </Link>
              </span>
            </div>
          )}

          <div className="ds-header__account">
            {user ? (
              <>
                <span className="ds-header__user">{user.name}</span>
                <button type="button" className="ds-header__text-button" onClick={user.onLogOut}>
                  Log out
                  <Icon name="logout" size="small" />
                </button>
              </>
            ) : (
              <Link variant="subtle" href={signInHref}>
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
