import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Price, type PriceSize } from './Price';

const meta = preview.meta({
  component: Price,
  tags: ['autodocs'],
  args: { amount: 2599, oldAmount: 4599, size: 'medium' },
});

export const Playground = meta.story({});

const sizes: PriceSize[] = ['small', 'medium', 'large'];

/** Rows are sizes. Columns show the price with and without a discount. */
export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>size</th>
          <th>regular</th>
          <th>discounted</th>
        </tr>
      </thead>
      <tbody>
        {sizes.map((s) => (
          <tr key={s}>
            <th scope="row">{s}</th>
            <td>
              <Price amount={995} size={s} />
            </td>
            <td>
              <Price amount={2599} oldAmount={4599} size={s} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
});

/** The currency sign moves with the locale. */
export const Currencies = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-stack">
      <Price amount={2599} oldAmount={4599} />
      <Price amount={59} oldAmount={79} currency="USD" locale="en-US" />
      <Price amount={49} currency="EUR" locale="de-DE" />
    </div>
  ),
});

/** Screen readers hear which price is old and which is new. */
export const Discounted = meta.story({
  args: { amount: 2599, oldAmount: 4599 },
  play: async ({ canvasElement }) => {
    const text = (canvasElement.textContent ?? '').replace(/\s+/g, ' ');
    await expect(text).toContain('Old price:');
    await expect(text).toContain('New price:');
  },
});

/** An old price that is not higher is not a discount, so it is not shown. */
export const NoFakeDiscount = meta.story({
  args: { amount: 2599, oldAmount: 2599 },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('s')).toBeNull();
  },
});
