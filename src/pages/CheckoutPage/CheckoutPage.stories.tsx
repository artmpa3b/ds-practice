import { expect, fn, waitFor } from 'storybook/test';
import {
  categories,
  checkoutCustomer,
  orderAdjustments,
  orderItems,
  paymentMethods,
  storeFooter,
  storeHeader,
} from '../../../.storybook/fixtures';
import preview from '../../../.storybook/preview';
import { CheckoutPage } from './CheckoutPage';

const meta = preview.meta({
  component: CheckoutPage,
  parameters: { bleed: true, controls: { disable: true } },
  globals: { backgrounds: { value: 'page' } },
  args: {
    header: storeHeader,
    categories,
    footer: storeFooter,
    customer: checkoutCustomer,
    items: orderItems,
    paymentOptions: paymentMethods,
    adjustments: orderAdjustments,
    totalNote: 'The bonus card gets 1 250 points for this order.',
    onLeave: fn(),
    onPay: fn(),
  },
});

/**
 * The payment step. "Confirm" without a method shows an error. A selected method shows its details
 * under the tiles. The earlier steps lead back to their pages.
 */
export const Payment = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Payment');
    await expect(canvas.getByRole('list', { name: 'Checkout steps' })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Confirm and go to review' }));
    await expect(canvas.getByRole('alert')).toHaveTextContent('Choose a payment method to continue.');

    await userEvent.click(canvas.getByText('Bank transfer'));
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(canvas.getByText('Selected: Bank transfer')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /^Delivery/ }));
    await expect(args.onLeave).toHaveBeenCalledWith('delivery');

    await userEvent.click(canvas.getByRole('button', { name: 'Confirm and go to review' }));
    const title = canvas.getByRole('heading', { level: 1 });
    await expect(title).toHaveTextContent('Review and pay');
    await waitFor(() => expect(title).toHaveFocus());
  },
});

/**
 * The review step. "Pay" needs the store rules accepted. The payment step stays one click away in the stepper.
 */
export const Review = meta.story({
  args: { initialStep: 'review', initialPayment: 'card' },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('table', { name: 'Cart' })).toBeInTheDocument();
    await expect(canvas.getByRole('region', { name: 'Order contact' })).toHaveTextContent('Bank card');

    await userEvent.click(canvas.getByRole('button', { name: 'Pay for the order' }));
    await expect(canvas.getByRole('alert')).toHaveTextContent('Accept the store rules to pay.');
    await expect(args.onPay).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole('checkbox', { name: /store rules/ }));
    await userEvent.click(canvas.getByRole('button', { name: 'Pay for the order' }));
    await expect(args.onPay).toHaveBeenCalledWith('card');

    await userEvent.click(canvas.getByRole('button', { name: /^Payment/ }));
    await expect(canvas.getByRole('radio', { name: 'Bank card' })).toBeChecked();
  },
});

/** The review step on a phone: the contact panel goes under the cart. */
export const Narrow = meta.story({
  args: { initialStep: 'review', initialPayment: 'card' },
  globals: { viewport: { value: 'mobile2', isRotated: false } },
});
