import { useId, type ReactNode } from 'react';
import { Button } from '../../atoms/Button';
import { Icon, type IconName } from '../../atoms/Icon';
import { Price } from '../../atoms/Price';
import { Rating } from '../../atoms/Rating';
import { Select, type SelectOption } from '../Select';
import './ProductCard.css';

export interface ProductCardProps {
  title: string;
  /** The product page. The title and the cover go there. */
  href: string;
  /** The cover. It needs no alt text: the title next to it names the product. */
  image: string;
  /** A line above the title, for example the genre and the publisher. */
  meta?: string;
  /** The category icon in the corner. `categoryLabel` is read instead of the icon. */
  categoryIcon?: IconName;
  categoryLabel?: string;
  rating?: number;
  /** A short warning in red, for example the days to a preorder release. */
  note?: ReactNode;
  /** Editions or platforms. The select is shown when there are two or more. */
  options?: SelectOption[];
  optionLabel?: string;
  option?: string;
  defaultOption?: string;
  onOptionChange?: (value: string) => void;
  price: number;
  oldPrice?: number;
  currency?: string;
  addToCartLabel?: string;
  onAddToCart?: () => void;
  saved?: boolean;
  onSaveChange?: (saved: boolean) => void;
  /** More actions in the drawer, for example share buttons. */
  actions?: ReactNode;
  /** The heading level of the title in the page outline. */
  headingLevel?: 2 | 3 | 4;
  /** Forces the drawer open for documentation. Do not use in product code. */
  'data-state'?: 'hover';
  className?: string;
}

/**
 * A product in a catalog grid. On hover or keyboard focus the card lifts and a drawer with the
 * buy actions opens at its bottom; the card grows, so the cards below it move down. Touch screens
 * show the drawer all the time.
 */
export function ProductCard({
  title,
  href,
  image,
  meta,
  categoryIcon,
  categoryLabel,
  rating,
  note,
  options,
  optionLabel = 'Edition',
  option,
  defaultOption,
  onOptionChange,
  price,
  oldPrice,
  currency,
  addToCartLabel = 'Add to cart',
  onAddToCart,
  saved = false,
  onSaveChange,
  actions,
  headingLevel = 3,
  'data-state': dataState,
  className,
}: ProductCardProps) {
  const titleId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <article
      aria-labelledby={titleId}
      className={['ds-product-card', className].filter(Boolean).join(' ')}
      data-state={dataState}
    >
      <div className="ds-product-card__media">
        {categoryIcon && (
          <span className="ds-product-card__category">
            <Icon name={categoryIcon} size="small" label={categoryLabel} />
          </span>
        )}
        {/* A second link to the same page; it is out of the tab order so keyboard users meet it once. */}
        <a href={href} tabIndex={-1} aria-hidden="true" className="ds-product-card__cover">
          <img src={image} alt="" loading="lazy" />
        </a>
      </div>

      <div className="ds-product-card__info">
        {meta && <p className="ds-product-card__meta">{meta}</p>}
        <Heading id={titleId} className="ds-product-card__title">
          <a href={href}>{title}</a>
        </Heading>
        {rating !== undefined && <Rating value={rating} size="small" />}
        {note && <p className="ds-product-card__note">{note}</p>}
      </div>

      <div className="ds-product-card__buy">
        {options && options.length > 1 && (
          <Select
            label={optionLabel}
            hideLabel
            size="small"
            options={options}
            value={option}
            defaultValue={defaultOption ?? (option === undefined ? options[0].value : undefined)}
            onChange={onOptionChange}
          />
        )}
        <Price amount={price} oldAmount={oldPrice} currency={currency} size="medium" className="ds-product-card__price" />
      </div>

      <div className="ds-product-card__drawer">
        <div className="ds-product-card__drawer-inner">
          <div className="ds-product-card__drawer-content">
            <Button variant="primary" size="medium" icon={<Icon name="cart" size="small" />} onClick={onAddToCart}>
              {addToCartLabel}
            </Button>
            <div className="ds-product-card__secondary">
              <button type="button" className="ds-product-card__save" aria-pressed={saved} onClick={() => onSaveChange?.(!saved)}>
                <Icon name={saved ? 'heart-filled' : 'heart'} size="small" />
                <span>Save</span>
              </button>
              {actions}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
