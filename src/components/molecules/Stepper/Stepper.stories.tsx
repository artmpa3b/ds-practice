import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Stepper, type StepperStep } from './Stepper';

const checkout: StepperStep[] = [
  { id: 'cart', label: 'Cart' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirm', label: 'Confirmation' },
];

const meta = preview.meta({
  component: Stepper,
  tags: ['autodocs'],
  args: { label: 'Checkout steps', steps: checkout, current: 'payment' },
  argTypes: {
    current: { control: 'select', options: checkout.map((s) => s.id) },
  },
});

/** The current step has `aria-current="step"`; screen readers also hear "completed" on the steps before it. */
export const Playground = meta.story({
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Checkout steps' });
    await expect(list).toBeInTheDocument();
    const items = canvas.getAllByRole('listitem');
    await expect(items[2]).toHaveAttribute('aria-current', 'step');
    await expect(items[0]).toHaveTextContent(/Cart.*completed/);
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

/** With `onStepClick`, the completed steps are buttons. The current and later steps are not. */
export const ClickableSteps = meta.story({
  args: { onStepClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const buttons = canvas.getAllByRole('button');
    await expect(buttons).toHaveLength(2);
    await userEvent.click(canvas.getByRole('button', { name: /^Delivery/ }));
    await expect(args.onStepClick).toHaveBeenCalledWith('delivery');
  },
});

function CheckoutDemo() {
  const [current, setCurrent] = useState('confirm');

  return <Stepper label="Checkout steps" steps={checkout} current={current} onStepClick={setCurrent} />;
}

/** Go back to a completed step. The steps after it become upcoming again. */
export const GoBack = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <CheckoutDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Cart/ }));
    await expect(canvas.getAllByRole('listitem')[0]).toHaveAttribute('aria-current', 'step');
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

/** Every position of the current step, and hover and focus on a completed step. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-stack">
      {checkout.map((s) => (
        <Stepper key={s.id} label={`Current: ${s.label}`} steps={checkout} current={s.id} onStepClick={() => {}} />
      ))}
      <Stepper
        label="Hover on Cart"
        steps={[{ ...checkout[0], 'data-state': 'hover' }, ...checkout.slice(1)]}
        current="payment"
        onStepClick={() => {}}
      />
      <Stepper
        label="Focus on Cart"
        steps={[{ ...checkout[0], 'data-state': 'focus' }, ...checkout.slice(1)]}
        current="payment"
        onStepClick={() => {}}
      />
    </div>
  ),
});
