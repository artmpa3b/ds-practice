import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Badge, type BadgeTone } from './Badge';

const meta = preview.meta({
  component: Badge,
  tags: ['autodocs'],
  args: { value: 6 },
});

export const Playground = meta.story({
  args: { tone: 'accent' },
});

const tones: BadgeTone[] = ['neutral', 'accent', 'danger'];
const values = [3, 42, 120];

/** Rows are tones, columns are number widths: one digit, two digits, over the maximum. */
export const Tones = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>tone</th>
          {values.map((v) => (
            <th key={v}>{v}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tones.map((tone) => (
          <tr key={tone}>
            <th scope="row">{tone}</th>
            {values.map((v) => (
              <td key={v}>
                <Badge tone={tone} value={v} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

export const OverMax = meta.story({
  args: { value: 120, label: '120 items in favourites' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('99+')).toBeVisible();
    await expect(canvas.getByText('120 items in favourites')).toBeInTheDocument();
  },
});
