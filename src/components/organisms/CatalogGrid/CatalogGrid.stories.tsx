import { Fragment, useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import { cover } from '../../../../.storybook/fixtures';
import preview from '../../../../.storybook/preview';
import { AttachedCard } from '../../molecules/AttachedCard';
import { ProductCard, type ProductCardProps } from '../../molecules/ProductCard';
import { CatalogGrid } from './CatalogGrid';

const platforms = [
  { value: 'ps', label: 'For PlayStation' },
  { value: 'pc', label: 'For PC' },
];

const palette = [
  ['#3b5b7a', '#14202c'],
  ['#7a3b52', '#2c1420'],
  ['#5b7a3b', '#202c14'],
  ['#7a6a3b', '#2c2614'],
  ['#4b3b7a', '#1a142c'],
  ['#3b7a72', '#142c29'],
];
const names = ['North', 'Glass', 'Iron', 'Orbit', 'Ember', 'Tide', 'Summit', 'Drift', 'Lumen', 'Quarry', 'Harbor', 'Vale'];

const product = (i: number): ProductCardProps => {
  const [from, to] = palette[i % palette.length];
  const name = names[i % names.length];

  return {
    title: i % 3 === 0 ? `${name}: Complete Edition` : name,
    href: `#product-${i}`,
    image: cover(from, to, name.toUpperCase()),
    meta: i % 2 ? 'Strategy game on Blu-ray' : 'Action game on two DVDs',
    categoryIcon: 'gamepad',
    categoryLabel: 'Games',
    rating: (i % 5) + 1,
    note: i % 4 === 1 ? 'Preorder! Release in 25 days' : undefined,
    options: i % 3 === 2 ? undefined : platforms,
    price: 995 + (i % 4) * 400,
    oldPrice: i % 4 === 0 ? 4599 : undefined,
  };
};

const joystick = {
  title: 'Pilot S300',
  href: '#joystick',
  image: cover('#6b6b6b', '#2a2a2a', 'S300', 120, 120),
  meta: 'Joystick',
  rating: 3,
  price: 2499,
};

const entries = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    i === 1 ? (
      <Fragment key={i}>
        <ProductCard {...product(i)} />
        <AttachedCard variant="gift" items={[{ ...joystick, meta: 'Joystick as a gift' }]} />
      </Fragment>
    ) : i === 6 ? (
      <Fragment key={i}>
        <ProductCard {...product(i)} />
        <AttachedCard variant="recommended" items={[joystick]} onAddToCart={() => {}} />
      </Fragment>
    ) : (
      <ProductCard key={i} {...product(i)} />
    ),
  );

const meta = preview.meta({
  component: CatalogGrid,
  tags: ['autodocs'],
  args: { label: 'Games', onLoadMore: fn(), children: entries(12) },
  argTypes: { children: { control: false } },
  globals: { backgrounds: { value: 'page' } },
});

/**
 * Four columns at this width. A product and its attached card stay together. The entries run
 * along the rows: entry 2 is in the second column, entry 5 starts the first column again.
 */
export const Playground = meta.story({
  decorators: [
    (Story) => (
      <div style={{ width: 952 }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await expect(canvasElement.querySelectorAll('.ds-catalog__column')).toHaveLength(4);
    await expect(canvasElement.querySelectorAll('.ds-catalog__entry')).toHaveLength(12);
    await expect(canvas.getByRole('list', { name: 'Games' })).toBeInTheDocument();
    const second = canvasElement.querySelectorAll('.ds-catalog__column')[1];
    await expect(second.querySelector('[aria-posinset="2"]')).not.toBeNull();
    await expect(second.querySelector('[aria-posinset="6"]')).not.toBeNull();

    await userEvent.click(canvas.getByRole('button', { name: 'Load more' }));
    await expect(args.onLoadMore).toHaveBeenCalledOnce();
  },
});

/** A narrow container has fewer columns. Here two columns of at least 220 px fit. */
export const Narrow = meta.story({
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('.ds-catalog__column')).toHaveLength(2));
  },
});

function GrowingCatalog() {
  const [count, setCount] = useState(8);
  const [loading, setLoading] = useState(false);

  return (
    <CatalogGrid
      label="Games"
      loading={loading}
      onLoadMore={() => {
        setLoading(true);
        setTimeout(() => {
          setCount((c) => c + 4);
          setLoading(false);
        }, 600);
      }}
    >
      {entries(count)}
    </CatalogGrid>
  );
}

/** "Load more" adds four entries. The new entries go to the ends of the columns, and the cards already shown do not move. */
export const LoadMore = meta.story({
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div style={{ width: 952 }}>
        <Story />
      </div>
    ),
  ],
  render: () => <GrowingCatalog />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvasElement.querySelectorAll('.ds-catalog__entry')).toHaveLength(8);
    await userEvent.click(canvas.getByRole('button', { name: 'Load more' }));
    await waitFor(() => expect(canvasElement.querySelectorAll('.ds-catalog__entry')).toHaveLength(12));
  },
});

/** Without `onLoadMore` the list ends with no fade. */
export const WithoutLoadMore = meta.story({
  args: { onLoadMore: undefined },
  decorators: [
    (Story) => (
      <div style={{ width: 952 }}>
        <Story />
      </div>
    ),
  ],
});
