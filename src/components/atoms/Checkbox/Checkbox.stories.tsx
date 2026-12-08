import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  component: Checkbox,
  tags: ['autodocs'],
  args: { children: 'PlayStation 4', onChange: fn() },
  argTypes: { 'data-state': { control: false } },
});

export const Playground = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const box = canvas.getByRole('checkbox', { name: 'PlayStation 4' });
    await userEvent.click(canvas.getByText('PlayStation 4'));
    await expect(box).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled'] as const;
type State = (typeof states)[number];
const columns = [
  { name: 'unchecked', props: {} },
  { name: 'checked', props: { defaultChecked: true } },
  { name: 'indeterminate', props: { indeterminate: true } },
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
                <Checkbox {...c.props} {...stateProps(state)}>
                  PlayStation 4
                </Checkbox>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

export const Indeterminate = meta.story({
  args: { indeterminate: true, children: 'All platforms' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'All platforms' })).toBePartiallyChecked();
  },
});
