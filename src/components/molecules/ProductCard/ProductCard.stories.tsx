import { useState } from 'react';
import { expect, fn, within } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { ProductCard, type ProductCardProps } from './ProductCard';

/** A plain cover drawn for the stories, so the repository holds no product art. */
const cover = (from: string, to: string, text: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="200" viewBox="0 0 150 200">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
      <rect width="150" height="200" fill="url(#g)"/>
      <text x="75" y="106" fill="#fff" font-family="sans-serif" font-size="20" font-weight="700" text-anchor="middle">${text}</text>
    </svg>`,
  )}`;

const platforms = [
  { value: 'ps', label: 'For PlayStation' },
  { value: 'xbox', label: 'For Xbox' },
  { value: 'pc', label: 'For PC' },
];

const base: ProductCardProps = {
  title: 'Northern Lights: Special Edition',
  href: '#product',
  image: cover('#3b5b7a', '#14202c', 'NORTH'),
  meta: 'Action game on two DVDs',
  categoryIcon: 'gamepad',
  categoryLabel: 'Games',
  rating: 4,
  options: platforms,
  price: 2599,
  oldPrice: 4599,
};

const meta = preview.meta({
  component: ProductCard,
  tags: ['autodocs'],
  args: { ...base, onAddToCart: fn(), onSaveChange: fn(), onOptionChange: fn() },
  argTypes: {
    image: { control: false },
    options: { control: false },
    actions: { control: false },
    categoryIcon: { control: false },
  },
  decorators: [
    (Story, { parameters }) =>
      parameters.fullGrid ? (
        <Story />
      ) : (
        <div style={{ width: 240 }}>
          <Story />
        </div>
      ),
  ],
});

/**
 * The drawer opens on hover and on keyboard focus, so a keyboard user reaches the buy actions.
 * The title is the one link in the tab order; the cover goes to the same page with the mouse.
 */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const card = canvas.getByRole('article', { name: base.title });
    await expect(card).toBeInTheDocument();

    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: base.title })).toHaveFocus();
    const add = await canvas.findByRole('button', { name: 'Add to cart' });
    await expect(add).toBeVisible();

    await userEvent.click(add);
    await expect(args.onAddToCart).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }));
    await expect(args.onSaveChange).toHaveBeenCalledWith(true);
  },
});

/** The drawer is open, as on hover. */
export const Open = meta.story({
  args: { 'data-state': 'hover' },
});

/** Preorder: a red note and no discount. One edition, so there is no select. */
export const Preorder = meta.story({
  args: {
    title: 'Glass Harbor',
    image: cover('#7a3b52', '#2c1420', 'GLASS'),
    note: 'Preorder! Release in 25 days',
    options: undefined,
    oldPrice: undefined,
    rating: 5,
  },
});

function SavableCard() {
  const [saved, setSaved] = useState(false);

  return <ProductCard {...base} data-state="hover" saved={saved} onSaveChange={setSaved} />;
}

/** "Save" is a toggle button. The heart fills when the product is saved. */
export const Save = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <SavableCard />,
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save' });
    await expect(save).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(save);
    await expect(save).toHaveAttribute('aria-pressed', 'true');
  },
});

const grid = [
  base,
  { ...base, title: 'Glass Harbor', image: cover('#7a3b52', '#2c1420', 'GLASS'), note: 'Preorder! Release in 25 days', oldPrice: undefined },
  { ...base, title: 'Iron Valley', image: cover('#5b7a3b', '#202c14', 'IRON'), meta: 'Strategy game on Blu-ray', rating: 3, oldPrice: undefined, price: 995 },
  { ...base, title: 'Quiet Orbit: Complete Edition', image: cover('#7a6a3b', '#2c2614', 'ORBIT'), rating: 3, options: undefined, oldPrice: undefined, price: 1299 },
];

/**
 * A catalog in columns on the page background, as in the mockups. Hover a card: it grows, and the
 * cards below it in the same column move down and keep their gap. The other columns do not move.
 */
export const Grid = meta.story({
  parameters: { controls: { disable: true }, fullGrid: true },
  globals: { backgrounds: { value: 'page' } },
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      {[0, 1, 2, 3].map((column) => (
        <div key={column} style={{ display: 'grid', flex: '0 0 220px', gap: 16 }}>
          {[0, 1].map((row) => {
            const p = grid[(column + row) % grid.length];

            return <ProductCard key={row} {...p} href={`#product-${column}-${row}`} />;
          })}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = within(canvasElement).getAllByRole('article');
    await expect(cards).toHaveLength(8);
  },
});
