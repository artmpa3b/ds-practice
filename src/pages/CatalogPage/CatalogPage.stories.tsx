import { expect, waitFor, within } from 'storybook/test';
import { catalogProducts, categories, storeFooter, storeHeader } from '../../../.storybook/fixtures';
import preview from '../../../.storybook/preview';
import { CatalogPage } from './CatalogPage';

const meta = preview.meta({
  component: CatalogPage,
  parameters: { bleed: true, controls: { disable: true } },
  globals: { backgrounds: { value: 'page' } },
  args: {
    title: 'Games',
    products: catalogProducts,
    types: [
      { value: 'game', label: 'Games' },
      { value: 'software', label: 'Software' },
      { value: 'movie', label: 'Movies' },
    ],
    categories,
    currentCategory: 'games',
    header: storeHeader,
    footer: storeFooter,
  },
});

const entries = (root: HTMLElement) => root.querySelectorAll('.ds-catalog__entry').length;

/**
 * The whole catalog page. The letter, the type, "On sale" and the sort change the list at once;
 * "Load more" adds the next eight products. Screen readers hear the count of results.
 */
export const Catalog = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Games' })).toBeInTheDocument();
    await expect(entries(canvasElement)).toBe(8);
    await expect(canvas.getByRole('status')).toHaveTextContent('24 products');

    await userEvent.click(canvas.getByRole('button', { name: 'Load more' }));
    await expect(entries(canvasElement)).toBe(16);

    await userEvent.click(canvas.getByRole('button', { name: 'G' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('1 product');
    await expect(canvas.getByRole('link', { name: 'Glass Harbor' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'On sale' }));
    await waitFor(() => expect(canvas.getByText('No products match these filters.')).toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', { name: 'Clear the filters' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('24 products');

    await userEvent.click(canvas.getByRole('button', { name: 'Type' }));
    await userEvent.click(within(canvas.getByRole('menu')).getByRole('menuitem', { name: 'Software' }));
    await expect(canvas.getByRole('button', { name: 'Type: Software' })).toBeInTheDocument();
    await expect(canvas.getByRole('status')).toHaveTextContent('4 products');
  },
});

/** The same page in a narrow window: two columns, and the category bar scrolls sideways. */
export const Narrow = meta.story({
  globals: { viewport: { value: 'mobile2', isRotated: false } },
});
