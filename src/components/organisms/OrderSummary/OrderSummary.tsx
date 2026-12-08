import { useId } from 'react';
import { Icon } from '../../atoms/Icon';
import { Price } from '../../atoms/Price';
import { CustomerStrip, type CustomerStripProps } from '../../molecules/CustomerStrip';
import './OrderSummary.css';

export interface OrderSummaryItem {
  id: string;
  /** A short line above the title, for example "PS5 game by Northwind". */
  meta?: string;
  title: string;
  /** The price of the row: unit price times quantity. */
  price: number;
}

export interface OrderSummaryProps {
  heading?: string;
  headingLevel?: 2 | 3;
  /** The dark strip with the customer's name above the order. */
  customer?: CustomerStripProps;
  items: OrderSummaryItem[];
  /** The text before the total. By default it counts the items. */
  totalLabel?: string;
  /** A note under the total, for example "Delivery is not included". */
  note?: string;
  currency?: string;
  locale?: string;
  className?: string;
}

/** The order in a side panel of checkout: the customer, the items and the total. */
export function OrderSummary({
  heading = 'Your order',
  headingLevel = 2,
  customer,
  items,
  totalLabel,
  note,
  currency,
  locale,
  className,
}: OrderSummaryProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const label = totalLabel ?? `Total for ${items.length === 1 ? '1 item' : `${items.length} items`}:`;

  return (
    <section className={['ds-order-summary', className].filter(Boolean).join(' ')} aria-labelledby={headingId}>
      {customer && <CustomerStrip {...customer} />}
      <div className="ds-order-summary__header">
        <Icon name="cart" size="large" />
        <Heading id={headingId} className="ds-order-summary__heading">
          {heading}
        </Heading>
      </div>
      <ul className="ds-order-summary__items">
        {items.map((item) => (
          <li key={item.id} className="ds-order-summary__item">
            {item.meta && <span className="ds-order-summary__meta">{item.meta}</span>}
            <span className="ds-order-summary__title">{item.title}</span>
            <Price amount={item.price} size="small" currency={currency} locale={locale} />
          </li>
        ))}
      </ul>
      <div className="ds-order-summary__total">
        <span>{label}</span>
        <Price amount={total} currency={currency} locale={locale} />
        {note && <span className="ds-order-summary__note">{note}</span>}
      </div>
    </section>
  );
}
