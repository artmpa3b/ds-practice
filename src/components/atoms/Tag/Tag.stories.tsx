import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Tag, type TagSize, type TagTone } from './Tag';

const meta = preview.meta({
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'PlayStation 4' },
  argTypes: { 'data-state': { control: false }, onRemove: { control: false } },
});

export const Playground = meta.story({
  args: { tone: 'neutral', size: 'small' },
});

const tones: TagTone[] = ['neutral', 'accent', 'success', 'danger'];
const sizes: TagSize[] = ['small', 'medium'];
const labels: Record<TagTone, string> = { neutral: 'PlayStation 4', accent: 'Pre-order', success: 'Delivered', danger: 'Cancelled' };

/** Rows are tones; columns are sizes, with and without an icon. */
export const Tones = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>tone</th>
          {sizes.map((size) => (
            <th key={size}>{size}</th>
          ))}
          {sizes.map((size) => (
            <th key={size}>{size} with icon</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tones.map((tone) => (
          <tr key={tone}>
            <th scope="row">{tone}</th>
            {sizes.map((size) => (
              <td key={size}>
                <Tag tone={tone} size={size}>
                  {labels[tone]}
                </Tag>
              </td>
            ))}
            {sizes.map((size) => (
              <td key={size}>
                <Tag tone={tone} size={size} icon="star">
                  {labels[tone]}
                </Tag>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

const states = ['Default', 'Hover', 'Focus'] as const;

/** A selected filter. Rows are states of the remove button, columns are sizes. */
export const Removable = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>state</th>
          {sizes.map((size) => (
            <th key={size}>{size}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {states.map((state) => (
          <tr key={state}>
            <th scope="row">{state}</th>
            {sizes.map((size) => (
              <td key={size}>
                <Tag
                  size={size}
                  onRemove={() => {}}
                  data-state={state === 'Hover' ? 'hover' : state === 'Focus' ? 'focus' : undefined}
                >
                  PlayStation 4
                </Tag>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

export const RemoveFilter = meta.story({
  args: { onRemove: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove PlayStation 4' }));
    await expect(args.onRemove).toHaveBeenCalledOnce();
  },
});
