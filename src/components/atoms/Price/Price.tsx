import type { HTMLAttributes } from 'react';
import './Price.css';

export type PriceSize = 'small' | 'medium' | 'large';

export interface PriceProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The price now, in whole currency units. */
  amount: number;
  /** The price before the discount. Shown struck through. */
  oldAmount?: number;
  currency?: string;
  locale?: string;
  /** small 14 px for lists, medium 20 px for cards, large 32 px for promos and product pages. */
  size?: PriceSize;
}

function format(amount: number, currency: string, locale: string) {
  const parts = new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).formatToParts(amount);
  const number = parts
    .filter((p) => p.type !== 'currency')
    .map((p) => p.value)
    .join('')
    .trim();
  const symbol = parts.find((p) => p.type === 'currency')?.value ?? currency;
  const symbolFirst = parts.findIndex((p) => p.type === 'currency') < parts.findIndex((p) => p.type === 'integer');

  return { number, symbol, symbolFirst };
}

function Amount({ amount, currency, locale }: { amount: number; currency: string; locale: string }) {
  const { number, symbol, symbolFirst } = format(amount, currency, locale);
  const unit = <span className="ds-price__currency">{symbol}</span>;

  return (
    <>
      {symbolFirst && unit}
      <span className="ds-price__number">{number}</span>
      {!symbolFirst && unit}
    </>
  );
}

/** A price: a bold number with a regular currency sign, and an optional old price. */
export function Price({
  amount,
  oldAmount,
  currency = 'RUB',
  locale = 'ru-RU',
  size = 'medium',
  className,
  ...rest
}: PriceProps) {
  const classes = ['ds-price', `ds-price--${size}`, className].filter(Boolean).join(' ');
  const discounted = oldAmount !== undefined && oldAmount > amount;

  return (
    <span {...rest} className={classes}>
      {discounted && (
        // Screen readers do not announce a strikethrough, so the words say which price is which.
        <s className="ds-price__old">
          <span className="ds-visually-hidden">Old price: </span>
          <Amount amount={oldAmount} currency={currency} locale={locale} />
        </s>
      )}
      <span className="ds-price__current">
        {discounted && <span className="ds-visually-hidden">New price: </span>}
        <Amount amount={amount} currency={currency} locale={locale} />
      </span>
    </span>
  );
}
