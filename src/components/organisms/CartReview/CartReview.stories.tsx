import { expect, within } from 'storybook/test';
import { orderAdjustments, orderItems } from '../../../../.storybook/fixtures';
import preview from '../../../../.storybook/preview';
import { CartReview } from './CartReview';

const meta = preview.meta({
  component: CartReview,
  tags: ['autodocs'],
  globals: { backgrounds: { value: 'page' } },
  args: {
    items: orderItems,
    adjustments: orderAdjustments,
    totalNote: 'The bonus card gets 1 250 points for this order.',
  },
  argTypes: { items: { control: false }, adjustments: { control: false } },
  render: (args) => (
    <div style={{ maxWidth: 760 }}>
      <CartReview {...args} />
    </div>
  ),
});

/**
 * The cart on the last checkout step. A bundled product hangs under its product behind a dashed line.
 * Discounts and delivery are dark rows; the total takes the discounts off.
 */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: 'Cart' });
    await expect(within(table).getAllByRole('columnheader')).toHaveLength(3);
    await expect(within(table).getByRole('rowheader', { name: /Vault Password Manager/ })).toHaveTextContent('Bundled with');
    const total = within(table).getByRole('rowheader', { name: 'Total to pay:' }).closest('tr');
    // 2 599 + 1 299 + 798 − 800 − 500
    await expect(total).toHaveTextContent(/3\s396/);
  },
});

/** Without discounts: the total is the sum of the rows. */
export const NoAdjustments = meta.story({
  args: { adjustments: [], totalNote: undefined },
  play: async ({ canvas }) => {
    const total = canvas.getByRole('rowheader', { name: 'Total to pay:' }).closest('tr');
    await expect(total).toHaveTextContent(/4\s696/);
  },
});
