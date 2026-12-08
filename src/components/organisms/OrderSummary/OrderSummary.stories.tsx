import { expect } from 'storybook/test';
import { orderItems } from '../../../../.storybook/fixtures';
import preview from '../../../../.storybook/preview';
import { OrderSummary } from './OrderSummary';

const meta = preview.meta({
  component: OrderSummary,
  tags: ['autodocs'],
  globals: { backgrounds: { value: 'page' } },
  args: {
    customer: { name: 'Alex Morgan', changeHref: '#contact' },
    items: orderItems.map(({ id, meta, title, price }) => ({ id, meta, title, price })),
    note: 'Delivery is not included.',
  },
  argTypes: { items: { control: false } },
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <OrderSummary {...args} />
    </div>
  ),
});

/** The side panel of the payment step: the customer, the items and their total. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Your order' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(canvas.getByText('Total for 3 items:')).toBeInTheDocument();
  },
});

/** One item, without the customer strip. */
export const OneItem = meta.story({
  args: { customer: undefined, items: [{ id: 'one', title: 'Brass Comet: Premiere Edition', price: 1299 }], note: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Total for 1 item:')).toBeInTheDocument();
  },
});
