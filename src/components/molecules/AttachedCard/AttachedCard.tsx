import { useId, type ReactNode } from 'react';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { Price } from '../../atoms/Price';
import { Rating } from '../../atoms/Rating';
import { CardDrawer } from '../ProductCard';
import './AttachedCard.css';

export type AttachedCardVariant = 'gift' | 'recommended' | 'bundle';

export interface AttachedItem {
  title: string;
  href: string;
  /** The picture. It needs no alt text: the title next to it names the product. */
  image: string;
  /** A line above the title, for example the product type. */
  meta?: string;
  rating?: number;
  /** Not shown on a gift. */
  price?: number;
}

export interface AttachedCardProps {
  /** gift: free with the product above. recommended: goes well with it. bundle: bought together for less. */
  variant: AttachedCardVariant;
  /** The coloured caption. Each variant has an English default. */
  caption?: ReactNode;
  /** One item, or two and more for a bundle. */
  items: AttachedItem[];
  /** The bundle price. */
  total?: number;
  /** The bundle price without the discount. */
  oldTotal?: number;
  currency?: string;
  /** Shows the drawer with the buy button. Not used on a gift, which comes with the product. */
  onAddToCart?: () => void;
  addToCartLabel?: string;
  /** Forces the drawer open for documentation. Do not use in product code. */
  'data-state'?: 'hover';
  className?: string;
}

const defaultCaption: Record<AttachedCardVariant, string> = {
  gift: 'Gift with purchase',
  recommended: 'Recommended',
  bundle: 'Bundle discount',
};

/**
 * A small card hung under a product card: a gift, a recommendation or a bundle. Put it right after
 * the product card in the same column; its hinges cover a gap of `attached-card.hinge`.
 */
export function AttachedCard({
  variant,
  caption,
  items,
  total,
  oldTotal,
  currency,
  onAddToCart,
  addToCartLabel = variant === 'bundle' ? 'Add bundle to cart' : 'Add to cart',
  'data-state': dataState,
  className,
}: AttachedCardProps) {
  const captionId = useId();
  const canBuy = variant !== 'gift' && onAddToCart;
  const classes = ['ds-attached-card', `ds-attached-card--${variant}`, canBuy && 'ds-card-drawer-host', className]
    .filter(Boolean)
    .join(' ');

  return (
    <article aria-labelledby={captionId} className={classes} data-state={dataState}>
      <p id={captionId} className="ds-attached-card__caption">
        {caption ?? defaultCaption[variant]}
      </p>

      <ul className="ds-attached-card__items">
        {items.map((item, index) => (
          <li key={item.href} className="ds-attached-card__item">
            {index > 0 && (
              <span className="ds-attached-card__sign" aria-hidden="true">
                <Icon name="plus" size="small" />
              </span>
            )}
            <div className="ds-attached-card__product">
              {/* A second link to the same page; it is out of the tab order so keyboard users meet it once. */}
              <a href={item.href} tabIndex={-1} aria-hidden="true" className="ds-attached-card__image">
                <img src={item.image} alt="" loading="lazy" />
              </a>
              <div className="ds-attached-card__text">
                {item.meta && <p className="ds-attached-card__meta">{item.meta}</p>}
                <a href={item.href} className="ds-attached-card__title">
                  {item.title}
                </a>
                {item.rating !== undefined && <Rating value={item.rating} size="small" />}
                {variant !== 'gift' && item.price !== undefined && (
                  <Price amount={item.price} currency={currency} size="small" />
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {variant === 'bundle' && total !== undefined && (
        <div className="ds-attached-card__total">
          <span className="ds-attached-card__sign" aria-hidden="true">
            =
          </span>
          <span className="ds-visually-hidden">Bundle price:</span>
          <Price amount={total} oldAmount={oldTotal} currency={currency} size="medium" />
        </div>
      )}

      {canBuy && (
        <CardDrawer>
          <Button variant="primary" size="medium" icon={<Icon name="cart" size="small" />} onClick={onAddToCart}>
            {addToCartLabel}
          </Button>
        </CardDrawer>
      )}
    </article>
  );
}
