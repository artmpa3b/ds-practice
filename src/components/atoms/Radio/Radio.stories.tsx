import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Radio, RadioGroup } from './Radio';

const meta = preview.meta({
  component: Radio,
  tags: ['autodocs'],
  args: { children: 'Courier', name: 'delivery', onChange: fn() },
  argTypes: { 'data-state': { control: false } },
});

export const Playground = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const radio = canvas.getByRole('radio', { name: 'Courier' });
    await userEvent.click(canvas.getByText('Courier'));
    await expect(radio).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled'] as const;
type State = (typeof states)[number];
const columns = [
  { name: 'unselected', props: {} },
  { name: 'selected', props: { defaultChecked: true } },
];

const stateProps = (state: State) => ({
  'data-state': state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined,
  disabled: state === 'Disabled',
});

/** Rows are states, columns are values. Every row has every column. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>state</th>
          {columns.map((c) => (
            <th key={c.name}>{c.name}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {states.map((state) => (
          <tr key={state}>
            <th scope="row">{state}</th>
            {columns.map((c) => (
              <td key={c.name}>
                {/* Each cell has its own name, so every selected example stays selected. */}
                <Radio name={`${state}-${c.name}`} {...c.props} {...stateProps(state)}>
                  Courier
                </Radio>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

const options = ['Courier', 'Pick up in a shop', 'Post'];

/** Arrow keys move the selection inside one group. */
export const Group = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioGroup legend="Delivery">
      {options.map((o, i) => (
        <Radio key={o} name="delivery-group" value={o} defaultChecked={i === 0}>
          {o}
        </Radio>
      ))}
    </RadioGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Delivery' });
    await expect(group).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('radio', { name: 'Courier' }));
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', { name: 'Pick up in a shop' })).toBeChecked();
    await expect(canvas.getByRole('radio', { name: 'Courier' })).not.toBeChecked();
  },
});

export const InlineGroup = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioGroup legend="Platform" inline>
      {['PlayStation 4', 'Xbox One', 'PC'].map((o, i) => (
        <Radio key={o} name="platform" value={o} defaultChecked={i === 0}>
          {o}
        </Radio>
      ))}
    </RadioGroup>
  ),
});

export const GroupError = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <RadioGroup legend="Payment" error="Select a payment method.">
      {['Bank card', 'Cash to the courier'].map((o) => (
        <Radio key={o} name="payment" value={o}>
          {o}
        </Radio>
      ))}
    </RadioGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Payment' })).toHaveAccessibleDescription('Select a payment method.');
  },
});
