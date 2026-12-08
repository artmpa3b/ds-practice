import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { ProductCard } from '../ProductCard';
import { AttachedCard, type AttachedItem } from './AttachedCard';

/** Plain pictures drawn for the stories, so the repository holds no product art. */
const picture = (from: string, to: string, text: string, w = 150, h = 200) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
      <rect width="${w}" height="${h}" rx="8" fill="url(#g)"/>
      <text x="${w / 2}" y="${h / 2 + 7}" fill="#fff" font-family="sans-serif" font-size="20" font-weight="700" text-anchor="middle">${text}</text>
    </svg>`,
  )}`;

const joystick: AttachedItem = {
  title: 'Pilot S300',
  href: '#joystick',
  image: picture('#6b6b6b', '#2a2a2a', 'S300', 120, 120),
  meta: 'Joystick',
  rating: 3,
  price: 2499,
};

const game: AttachedItem = {
  title: 'Glass Harbor',
  href: '#glass-harbor',
  image: picture('#7a3b52', '#2c1420', 'GLASS'),
  meta: 'Shooter for PlayStation',
  rating: 3,
  price: 399,
};

const meta = preview.meta({
  component: AttachedCard,
  tags: ['autodocs'],
  args: { variant: 'bundle', items: [joystick, game], total: 1500, oldTotal: 2898, onAddToCart: fn() },
  argTypes: { items: { control: false } },
  decorators: [
    (Story, { parameters }) =>
      parameters.column ? (
        <Story />
      ) : (
        <div style={{ width: 240, paddingTop: 16 }}>
          <Story />
        </div>
      ),
  ],
});

/** A bundle: the items with a plus between them, then the bundle price. Focus in the card opens the buy drawer. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('article', { name: 'Bundle discount' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
    await expect(canvas.getByText('Bundle price:')).toBeInTheDocument();

    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: 'Pilot S300' })).toHaveFocus();
    const add = await canvas.findByRole('button', { name: 'Add bundle to cart' });
    await userEvent.click(add);
    await expect(args.onAddToCart).toHaveBeenCalledOnce();
  },
});

/** A gift comes with the product above it, so it has no price and no buy button. */
export const Gift = meta.story({
  args: { variant: 'gift', items: [{ ...joystick, meta: 'Joystick as a gift' }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('article', { name: 'Gift with purchase' })).toBeInTheDocument();
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
    await expect(canvas.queryByText(/2\s?499/)).not.toBeInTheDocument();
  },
});

/** A product that goes well with the one above. It can be bought from here. */
export const Recommended = meta.story({
  args: { variant: 'recommended', items: [joystick] },
});

/** The drawer is open, as on hover. */
export const BundleOpen = meta.story({
  args: { 'data-state': 'hover' },
});

/**
 * A column as in the catalog: a product card, a gift hung under it and a bundle under that. The
 * hinges cover the 16 px gap of the column.
 */
export const InColumn = meta.story({
  parameters: { controls: { disable: true }, column: true },
  globals: { backgrounds: { value: 'page' } },
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 240 }}>
      <ProductCard
        title="Northern Lights"
        href="#northern-lights"
        image={picture('#3b5b7a', '#14202c', 'NORTH')}
        meta="Action game on two DVDs"
        categoryIcon="gamepad"
        categoryLabel="Games"
        rating={3}
        options={[
          { value: 'ps', label: 'For PlayStation' },
          { value: 'pc', label: 'For PC' },
        ]}
        price={2599}
      />
      <AttachedCard variant="gift" items={[{ ...joystick, meta: 'Joystick as a gift' }]} />
      <AttachedCard variant="bundle" items={[joystick, game]} total={1500} oldTotal={2898} onAddToCart={() => {}} />
    </div>
  ),
});
