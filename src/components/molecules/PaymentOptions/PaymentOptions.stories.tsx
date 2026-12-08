import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import { paymentMethods } from '../../../../.storybook/fixtures';
import preview from '../../../../.storybook/preview';
import { PaymentOptions } from './PaymentOptions';

const meta = preview.meta({
  component: PaymentOptions,
  tags: ['autodocs'],
  args: {
    legend: 'Choose a payment method',
    options: paymentMethods,
    value: null,
    onChange: fn(),
  },
  argTypes: { options: { control: false } },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);

    return (
      <div style={{ maxWidth: 720 }}>
        <PaymentOptions
          {...args}
          value={value}
          onChange={(next) => {
            setValue(next);
            args.onChange(next);
          }}
        />
      </div>
    );
  },
});

/** Nine tiles; a click anywhere on a tile selects it. The last method is not available for this order. */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Bank transfer'));
    await expect(args.onChange).toHaveBeenLastCalledWith('transfer');
    await expect(canvas.getByRole('radio', { name: 'Bank transfer' })).toBeChecked();
    await expect(canvas.getByRole('radio', { name: 'Other methods' })).toBeDisabled();
  },
});

/** The arrow keys move the selection between tiles, as in any radio group. */
export const Keyboard = meta.story({
  args: { value: 'card' },
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('radio', { name: 'Bank card' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(args.onChange).toHaveBeenLastCalledWith('courier');
    await expect(canvas.getByRole('radio', { name: 'Cash to the courier' })).toHaveFocus();
  },
});

/** Each state side by side: rest, hover, focus, selected and not available. */
export const States = meta.story({
  args: {
    value: 'transfer',
    options: [
      paymentMethods[0],
      { ...paymentMethods[1], 'data-state': 'hover' },
      { ...paymentMethods[4], 'data-state': 'focus' },
      paymentMethods[2],
      paymentMethods[8],
    ],
  },
});
