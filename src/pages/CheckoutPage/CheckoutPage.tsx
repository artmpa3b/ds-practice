import { useId, useRef, useState, type FormEvent } from 'react';
import { Button } from '../../components/atoms/Button';
import { Checkbox } from '../../components/atoms/Checkbox';
import { Icon } from '../../components/atoms/Icon';
import { Link } from '../../components/atoms/Link';
import { CustomerStrip } from '../../components/molecules/CustomerStrip';
import { PaymentOptions, type PaymentOption } from '../../components/molecules/PaymentOptions';
import { Stepper } from '../../components/molecules/Stepper';
import { CartReview, type CartReviewAdjustment, type CartReviewItem } from '../../components/organisms/CartReview';
import type { CategoryNavItem } from '../../components/organisms/CategoryNav';
import type { FooterProps } from '../../components/organisms/Footer';
import type { HeaderProps } from '../../components/organisms/Header';
import { OrderSummary } from '../../components/organisms/OrderSummary';
import { PageLayout } from '../PageLayout';
import './CheckoutPage.css';

export type CheckoutStep = 'cart' | 'sign-in' | 'delivery' | 'payment' | 'review';

export interface CheckoutPaymentOption extends PaymentOption {
  /** What happens next with this method. Shown under the tiles when the method is selected. */
  details?: string;
}

export interface CheckoutCustomer {
  name: string;
  phone: string;
  email: string;
  /** How and where the order goes, for example "Courier to 12 Elm Street, flat 4". */
  delivery: string;
  /** The customer's comment to the order. */
  comment?: string;
  changeHref?: string;
}

export interface CheckoutPageProps {
  header: HeaderProps;
  categories: CategoryNavItem[];
  footer: FooterProps;
  customer: CheckoutCustomer;
  items: CartReviewItem[];
  paymentOptions: CheckoutPaymentOption[];
  /** Discounts and delivery on the review step. */
  adjustments?: CartReviewAdjustment[];
  /** The bonus points the order earns, under the total. */
  totalNote?: string;
  rulesHref?: string;
  /** The step to open on. Only the payment and review steps are on this page. */
  initialStep?: 'payment' | 'review';
  initialPayment?: string | null;
  /** Called for the steps that are on other pages: cart, sign-in and delivery. */
  onLeave?: (step: CheckoutStep) => void;
  onPay?: (payment: string) => void;
}

const steps: { id: CheckoutStep; label: string }[] = [
  { id: 'cart', label: 'Cart' },
  { id: 'sign-in', label: 'Sign in' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'payment', label: 'Payment' },
  { id: 'review', label: 'Review and pay' },
];

/** The last two checkout steps: choose how to pay, then review the order and pay. */
export function CheckoutPage({
  header,
  categories,
  footer,
  customer,
  items,
  paymentOptions,
  adjustments,
  totalNote,
  rulesHref = '#rules',
  initialStep = 'payment',
  initialPayment = null,
  onLeave,
  onPay,
}: CheckoutPageProps) {
  const [step, setStep] = useState<'payment' | 'review'>(initialStep);
  const [payment, setPayment] = useState<string | null>(initialPayment);
  const [paymentError, setPaymentError] = useState(false);
  const [rules, setRules] = useState(false);
  const [rulesError, setRulesError] = useState(false);
  const [bonusCard, setBonusCard] = useState(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const errorId = useId();

  const selected = paymentOptions.find((o) => o.value === payment);
  const stepLabel = steps.find((s) => s.id === step)?.label;

  const goTo = (next: CheckoutStep) => {
    if (next !== 'payment' && next !== 'review') {
      onLeave?.(next);

      return;
    }
    setStep(next);
    // The new step replaces the content, so focus moves to its title and screen readers hear where they are.
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  const confirmPayment = (event: FormEvent) => {
    event.preventDefault();
    if (!payment) {
      setPaymentError(true);

      return;
    }
    goTo('review');
  };

  const pay = (event: FormEvent) => {
    event.preventDefault();
    if (!rules) {
      setRulesError(true);

      return;
    }
    if (payment) onPay?.(payment);
  };

  return (
    <PageLayout header={header} categories={categories} footer={footer}>
      <h1 ref={titleRef} tabIndex={-1} className="ds-page__title ds-checkout__title">
        <span className="ds-visually-hidden">Checkout: </span>
        {stepLabel}
      </h1>

      <Stepper label="Checkout steps" steps={steps} current={step} onStepClick={(id) => goTo(id as CheckoutStep)} />

      <div className="ds-checkout">
        {step === 'payment' ? (
          <>
            <form className="ds-checkout__main" onSubmit={confirmPayment} noValidate>
              <div className="ds-checkout__card">
                <PaymentOptions
                  legend="Choose a payment method"
                  options={paymentOptions}
                  value={payment}
                  onChange={(value) => {
                    setPayment(value);
                    setPaymentError(false);
                  }}
                  className="ds-checkout__payment"
                />
                <div className="ds-checkout__actions">
                  {paymentError && (
                    <p id={errorId} role="alert" className="ds-checkout__error">
                      <Icon name="alert" size="small" />
                      Choose a payment method to continue.
                    </p>
                  )}
                  <Button type="submit" size="large" aria-describedby={paymentError ? errorId : undefined}>
                    Confirm and go to review
                  </Button>
                </div>
              </div>

              {selected?.details && (
                <div className="ds-checkout__notice" aria-live="polite">
                  <Icon name={selected.icon} size="large" className="ds-checkout__notice-icon" />
                  <div>
                    <p className="ds-checkout__notice-title">Selected: {selected.label}</p>
                    <p>{selected.details}</p>
                  </div>
                </div>
              )}
            </form>

            <OrderSummary
              className="ds-checkout__aside"
              customer={{ name: customer.name, changeHref: customer.changeHref }}
              items={items.map(({ id, meta, title, price }) => ({ id, meta, title, price }))}
              note="Delivery is not included."
            />
          </>
        ) : (
          <>
            <form className="ds-checkout__main ds-checkout__card" onSubmit={pay} noValidate>
              <CartReview items={items} adjustments={adjustments} totalNote={totalNote} />

              <div className="ds-checkout__agreements">
                <Checkbox
                  checked={rules}
                  aria-invalid={rulesError || undefined}
                  aria-describedby={rulesError ? errorId : undefined}
                  onChange={(e) => {
                    setRules(e.target.checked);
                    setRulesError(false);
                  }}
                >
                  I have read the <Link href={rulesHref}>store rules</Link> and accept them
                </Checkbox>
                <Checkbox checked={bonusCard} onChange={(e) => setBonusCard(e.target.checked)}>
                  Add a bonus card application to the order
                </Checkbox>
                {rulesError && (
                  <p id={errorId} role="alert" className="ds-checkout__error">
                    <Icon name="alert" size="small" />
                    Accept the store rules to pay.
                  </p>
                )}
              </div>

              <div className="ds-checkout__pay">
                <Button type="submit" size="xlarge" className="ds-checkout__pay-button">
                  Pay for the order
                </Button>
                <p className="ds-checkout__secure">
                  <Icon name="lock" size="small" />
                  The connection is secure
                </p>
              </div>
            </form>

            <section className="ds-checkout__aside ds-checkout__contacts" aria-labelledby={`${errorId}-contacts`}>
              <h2 id={`${errorId}-contacts`} className="ds-checkout__contacts-heading">
                Order contact
              </h2>
              <CustomerStrip name={customer.name} changeHref={customer.changeHref} />
              <dl className="ds-checkout__details">
                <div>
                  <dt>Phone</dt>
                  <dd>{customer.phone}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{customer.email}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{customer.delivery}</dd>
                </div>
                {selected && (
                  <div>
                    <dt>Payment</dt>
                    <dd>{selected.label}</dd>
                  </div>
                )}
                {customer.comment && (
                  <div>
                    <dt>Comment</dt>
                    <dd className="ds-checkout__comment">{customer.comment}</dd>
                  </div>
                )}
              </dl>
            </section>
          </>
        )}
      </div>
    </PageLayout>
  );
}
