import { Icon } from '../../atoms/Icon';
import { Link } from '../../atoms/Link';
import './CustomerStrip.css';

export interface CustomerStripProps {
  /** The person who places the order. */
  name: string;
  /** A link to change the delivery contact. Leave it out when the contact cannot change here. */
  changeHref?: string;
  changeLabel?: string;
  className?: string;
}

/** A dark strip with the customer's name, at the top of the order panels in checkout. */
export function CustomerStrip({ name, changeHref, changeLabel = 'Change the delivery contact', className }: CustomerStripProps) {
  return (
    <div className={['ds-customer-strip', className].filter(Boolean).join(' ')}>
      <Icon name="user" size="large" className="ds-customer-strip__icon" />
      <div className="ds-customer-strip__text">
        <span className="ds-customer-strip__name">{name}</span>
        {changeHref && (
          <Link href={changeHref} variant="subtle" className="ds-customer-strip__link">
            {changeLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
