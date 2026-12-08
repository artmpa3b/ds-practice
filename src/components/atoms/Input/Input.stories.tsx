import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Input, type InputSize } from './Input';

const meta = preview.meta({
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Email', placeholder: 'name@example.com' },
  argTypes: { 'data-state': { control: false } },
});

export const Playground = meta.story({
  args: { size: 'medium', hint: 'We send the order status here.' },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled', 'Error'] as const;
type State = (typeof states)[number];

const stateProps = (state: State) => ({
  'data-state': state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined,
  disabled: state === 'Disabled',
  error: state === 'Error' ? 'Enter an email like name@example.com' : undefined,
});

const columns = [
  { name: 'empty', props: {} },
  { name: 'filled', props: { defaultValue: 'sinelnikov@example.com' } },
  { name: 'with icon', props: { icon: 'search' as const, label: 'Search', placeholder: 'Search products' } },
];

/** Rows are states, columns are variants. Every row has every column. */
const StateGrid = ({ size }: { size: InputSize }) => (
  <div className="sb-field-grid">
    <span />
    {columns.map((c) => (
      <span key={c.name} className="sb-field-grid__head">
        {c.name}
      </span>
    ))}
    {states.map((state) => (
      <div key={state} className="sb-field-grid__row">
        <span className="sb-field-grid__head">{state}</span>
        {columns.map((c) => (
          <Input key={c.name} label="Email" placeholder="name@example.com" size={size} {...c.props} {...stateProps(state)} />
        ))}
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

export const Large = meta.story({
  render: () => <StateGrid size="large" />,
  parameters: { controls: { disable: true } },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { defaultValue: 'sinelnikov@', error: 'Enter an email like name@example.com' },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription('Enter an email like name@example.com');
    await userEvent.type(field, 'example.com');
    await expect(field).toHaveValue('sinelnikov@example.com');
  },
});
