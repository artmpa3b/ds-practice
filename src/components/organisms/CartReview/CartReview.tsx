import { Fragment, useId } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import { Price } from '../../atoms/Price';
import './CartReview.css';

interface CartReviewProduct {
  id: string;
  /** A small cover. Decorative: the title names the product. */
  image: string;
  /** A short line above the title, for example "PS5 game by Northwind". */
  meta?: string;
  title: string;
}

export interface CartReviewItem extends CartReviewProduct {
  quantity: number;
  /** The price of the row: unit price times quantity. */
  price: number;
  /** A caption under the price, for example "250 × 2 = 500 bonus points". */
  bonus?: string;
  /** Products that come in the same box at no extra cost. */
  bundled?: CartReviewProduct[];
}

export interface CartReviewAdjustment {
  id: string;
  icon: IconName;
  label: string;
  /** Added to the total. A discount is negative. */
  amount?: number;
  /** Shown instead of an amount, for example "Free". */
  text?: string;
}

export interface CartReviewProps {
  heading?: string;
  headingLevel?: 2 | 3;
  items: CartReviewItem[];
  /** Discounts and delivery, in dark rows under the items. */
  adjustments?: CartReviewAdjustment[];
  totalLabel?: string;
  /** A note under the total, for example the bonus points the order earns. */
  totalNote?: string;
  bundledLabel?: string;
  currency?: string;
  locale?: string;
  className?: string;
}

function Product({ image, meta, title }: CartReviewProduct) {
  return (
    <div className="ds-cart-review__product">
      <img className="ds-cart-review__image" src={image} alt="" />
      <div className="ds-cart-review__name">
        {meta && <span className="ds-cart-review__meta">{meta}</span>}
        <span className="ds-cart-review__title">{title}</span>
      </div>
    </div>
  );
}

/** The cart as a table for the last checkout step: items, bundled products, discounts and the total to pay. */
export function CartReview({
  heading = 'Cart',
  headingLevel = 2,
  items,
  adjustments = [],
  totalLabel = 'Total to pay:',
  totalNote,
  bundledLabel = 'Bundled with',
  currency,
  locale,
  className,
}: CartReviewProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;
  const total = items.reduce((sum, item) => sum + item.price, 0) + adjustments.reduce((sum, row) => sum + (row.amount ?? 0), 0);
  const money = { currency, locale };

  return (
    <section className={['ds-cart-review', className].filter(Boolean).join(' ')} aria-labelledby={headingId}>
      <Heading id={headingId} className="ds-cart-review__heading">
        {heading}
      </Heading>
      <table className="ds-cart-review__table" aria-labelledby={headingId}>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col" className="ds-cart-review__quantity">
              Quantity
            </th>
            <th scope="col" className="ds-cart-review__price">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ quantity, price, bonus, bundled = [], ...product }) => (
            <Fragment key={product.id}>
              <tr className="ds-cart-review__row">
                <th scope="row">
                  <Product {...product} />
                </th>
                <td className="ds-cart-review__quantity" data-label="Quantity">
                  {quantity}
                </td>
                <td className="ds-cart-review__price">
                  <Price amount={price} size="small" {...money} />
                  {bonus && <span className="ds-cart-review__bonus">{bonus}</span>}
                </td>
              </tr>
              {bundled.map((extra) => (
                <tr key={extra.id} className="ds-cart-review__row ds-cart-review__row--bundled">
                  <th scope="row">
                    <span className="ds-cart-review__bundle-label">{bundledLabel}</span>
                    <Product {...extra} />
                  </th>
                  <td className="ds-cart-review__quantity">
                    <span className="ds-visually-hidden">Included</span>
                  </td>
                  <td className="ds-cart-review__price">
                    <span className="ds-visually-hidden">Included</span>
                  </td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
        {adjustments.length > 0 && (
          <tbody className="ds-cart-review__adjustments">
            {adjustments.map((row) => (
              <tr key={row.id}>
                <th scope="row" colSpan={2}>
                  <span className="ds-cart-review__adjustment">
                    <Icon name={row.icon} className="ds-cart-review__adjustment-icon" />
                    {row.label}
                  </span>
                </th>
                <td className="ds-cart-review__price">
                  {row.text ?? (row.amount !== undefined && <Price amount={row.amount} size="small" {...money} />)}
                </td>
              </tr>
            ))}
          </tbody>
        )}
        <tfoot>
          <tr>
            <th scope="row" colSpan={2} className="ds-cart-review__total-label">
              {totalLabel}
            </th>
            <td className="ds-cart-review__price">
              <Price amount={total} {...money} />
            </td>
          </tr>
          {totalNote && (
            <tr>
              <td colSpan={3} className="ds-cart-review__note">
                {totalNote}
              </td>
            </tr>
          )}
        </tfoot>
      </table>
    </section>
  );
}
