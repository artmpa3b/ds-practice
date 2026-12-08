import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Rating, type RatingSize } from './Rating';

const meta = preview.meta({
  component: Rating,
  tags: ['autodocs'],
  args: { value: 4 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 5, step: 0.5 } } },
});

export const Playground = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Rated 4 out of 5' })).toBeInTheDocument();
  },
});

const sizes: RatingSize[] = ['small', 'medium'];
const values = [0, 1, 2, 3, 4, 5];

/** Rows are scores, columns are sizes. */
export const Scores = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>score</th>
          {sizes.map((s) => (
            <th key={s}>{s}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {values.map((v) => (
          <tr key={v}>
            <th scope="row">{v}</th>
            {sizes.map((s) => (
              <td key={s}>
                <Rating value={v} size={s} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

/** 3.6 shows four stars. The score is rounded, not cut. */
export const Rounding = meta.story({
  args: { value: 3.6 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Rated 4 out of 5' })).toBeInTheDocument();
  },
});
