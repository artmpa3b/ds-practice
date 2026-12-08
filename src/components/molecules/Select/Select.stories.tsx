import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Select, type SelectOption, type SelectProps, type SelectSize } from './Select';

const platforms: SelectOption[] = [
  { value: 'ps4', label: 'PlayStation 4' },
  { value: 'ps5', label: 'PlayStation 5' },
  { value: 'xbox', label: 'Xbox Series X' },
  { value: 'switch', label: 'Nintendo Switch', disabled: true },
  { value: 'pc', label: 'PC' },
];

const meta = preview.meta({
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Platform', options: platforms, placeholder: 'Choose a platform', onChange: fn() },
  argTypes: { 'data-state': { control: false }, options: { control: false } },
});

/** Mouse: a click opens the list on the selected option, a click on an option chooses it. */
export const Playground = meta.story({
  args: { defaultValue: 'ps5', hint: 'The price depends on the platform.' },
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole('combobox', { name: 'Platform' });
    await expect(field).toHaveTextContent('PlayStation 5');
    await userEvent.click(field);
    const list = canvas.getByRole('listbox', { name: 'Platform' });
    await waitFor(() => expect(list).toBeVisible());
    await expect(field).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'PlayStation 5' }).id);
    await userEvent.click(canvas.getByRole('option', { name: 'PC' }));
    await expect(args.onChange).toHaveBeenCalledWith('pc');
    await waitFor(() => expect(list).not.toBeVisible());
    await expect(field).toHaveTextContent('PC');
    await expect(field).toHaveFocus();
  },
});

/** Keyboard: arrows stop at the ends and skip disabled options; Escape keeps the old value. */
export const Keyboard = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole('combobox', { name: 'Platform' });
    const active = () => document.getElementById(field.getAttribute('aria-activedescendant') ?? '');

    field.focus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(field).toHaveAttribute('aria-expanded', 'true'));
    await expect(active()).toHaveTextContent('PlayStation 4');
    await userEvent.keyboard('{ArrowUp}');
    await expect(active()).toHaveTextContent('PlayStation 4');
    await userEvent.keyboard('{End}');
    await expect(active()).toHaveTextContent('PC');
    await userEvent.keyboard('{ArrowUp}');
    await expect(active()).toHaveTextContent('Xbox Series X');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(field).toHaveAttribute('aria-expanded', 'false'));
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.keyboard(' ');
    await waitFor(() => expect(field).toHaveAttribute('aria-expanded', 'true'));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(field).toHaveAttribute('aria-expanded', 'false'));
    await expect(args.onChange).toHaveBeenCalledWith('ps5');
    await expect(field).toHaveTextContent('PlayStation 5');
    await expect(field).toHaveFocus();
  },
});

/** Typing the first letters moves to a matching option. The same letter again goes to the next match. */
export const Typeahead = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole('combobox', { name: 'Platform' });
    const active = () => document.getElementById(field.getAttribute('aria-activedescendant') ?? '');

    field.focus();
    await userEvent.keyboard('x');
    await waitFor(() => expect(active()).toHaveTextContent('Xbox Series X'));
    await userEvent.keyboard('{Escape}');
    await new Promise((r) => setTimeout(r, 600));
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('p');
    await expect(active()).toHaveTextContent('PlayStation 5');
    await userEvent.keyboard('p');
    await expect(active()).toHaveTextContent('PC');
    await userEvent.keyboard('{Tab}');
    await expect(args.onChange).toHaveBeenCalledWith('pc');
  },
});

function ControlledSelect(props: SelectProps) {
  const [value, setValue] = useState('xbox');

  return (
    <div className="sb-stack">
      <Select {...props} value={value} onChange={setValue} />
      <span>Selected: {value}</span>
    </div>
  );
}

/** The owner keeps the value. */
export const Controlled = meta.story({
  render: (args) => <ControlledSelect {...args} />,
});

const states = ['Default', 'Hover', 'Focus', 'Disabled', 'Error'] as const;
type State = (typeof states)[number];

const stateProps = (state: State) => ({
  'data-state': state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined,
  disabled: state === 'Disabled',
  error: state === 'Error' ? 'Choose a platform.' : undefined,
});

const columns = [
  { name: 'empty', props: {} },
  { name: 'selected', props: { defaultValue: 'ps4' } },
];

/** Rows are states, columns are values. Every row has every column. */
const StateGrid = ({ size }: { size: SelectSize }) => (
  <div className="sb-field-grid">
    <span />
    {columns.map((c) => (
      <span key={c.name} className="sb-field-grid__head">
        {c.name}
      </span>
    ))}
    <span />
    {states.map((state) => (
      <div key={state} className="sb-field-grid__row">
        <span className="sb-field-grid__head">{state}</span>
        {columns.map((c) => (
          <Select
            key={c.name}
            label="Platform"
            placeholder="Choose a platform"
            options={platforms}
            size={size}
            {...c.props}
            {...stateProps(state)}
          />
        ))}
        <span />
      </div>
    ))}
  </div>
);

export const Small = meta.story({
  render: () => <StateGrid size="small" />,
  parameters: { controls: { disable: true } },
});

export const Medium = meta.story({
  render: () => <StateGrid size="medium" />,
  parameters: { controls: { disable: true } },
});

/** On a product card the label is hidden but still read by screen readers. */
export const OnProductCard = meta.story({
  args: { hideLabel: true, size: 'small', defaultValue: 'ps4' },
});
