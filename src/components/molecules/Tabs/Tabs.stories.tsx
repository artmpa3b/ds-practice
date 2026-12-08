import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Text } from '../../atoms/Text';
import { Tabs, type TabItem } from './Tabs';

const panel = (text: string) => <Text>{text}</Text>;

const accountTabs: TabItem[] = [
  { value: 'wishlist', label: 'Wishlist', icon: 'heart', count: 6, content: panel('Six products you saved.') },
  { value: 'viewed', label: 'Viewed', icon: 'eye', count: 15, content: panel('Products you looked at recently.') },
  { value: 'orders', label: 'Orders', icon: 'cart', content: panel('Your orders and their status.') },
  { value: 'preorders', label: 'Pre-orders', icon: 'calendar', content: panel('Games that are not out yet.') },
  { value: 'digital', label: 'Digital', icon: 'download', disabled: true, content: panel('Keys and downloads.') },
];

const meta = preview.meta({
  component: Tabs,
  tags: ['autodocs'],
  args: { label: 'Account', items: accountTabs, onChange: fn() },
  argTypes: { items: { control: false } },
});

/** Mouse: a click opens the tab and shows its panel. */
export const Playground = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const orders = canvas.getByRole('tab', { name: 'Orders' });
    await userEvent.click(orders);
    await expect(orders).toHaveAttribute('aria-selected', 'true');
    await expect(args.onChange).toHaveBeenCalledWith('orders');
    await expect(canvas.getByRole('tabpanel', { name: 'Orders' })).toHaveTextContent('Your orders and their status.');
  },
});

/** Keyboard: one Tab stop for the list, the arrows wrap and skip disabled tabs, Home and End go to the ends. */
export const Keyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });

    await userEvent.tab();
    await expect(tab(/Wishlist/)).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(tab(/Pre-orders/)).toHaveFocus();
    await expect(tab(/Pre-orders/)).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab(/Wishlist/)).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(tab(/Pre-orders/)).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(tab(/Wishlist/)).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole('tabpanel')).toHaveFocus();
  },
});

/** The bar across the content width, as on the about and contacts pages. */
export const FullWidth = meta.story({
  args: {
    label: 'About the shop',
    fullWidth: true,
    items: [
      { value: 'about', label: 'About us', content: panel('Who we are.') },
      { value: 'franchise', label: 'Franchise', content: panel('Open your own shop.') },
      { value: 'jobs', label: 'Jobs', content: panel('Open positions.') },
      { value: 'contacts', label: 'Contacts', content: panel('Phones and addresses.') },
    ],
  },
});

/** Search results: each tab shows how many results it has. */
export const WithCounts = meta.story({
  args: {
    label: 'Search results',
    items: [
      { value: 'all', label: 'All results', count: 13, content: panel('Thirteen results.') },
      { value: 'games', label: 'Games', count: 2, content: panel('Two games.') },
      { value: 'movies', label: 'Movies', count: 3, content: panel('Three movies.') },
      { value: 'music', label: 'Music', count: 5, content: panel('Five albums.') },
      { value: 'news', label: 'News', count: 1, content: panel('One news item.') },
    ],
  },
});

/** Text tabs inside a card, as on the shop page. */
export const Link = meta.story({
  args: {
    label: 'Shop',
    variant: 'link',
    items: [
      { value: 'photos', label: 'Photos', content: panel('Photos of the shop.') },
      { value: 'plan', label: 'Floor plan', content: panel('Where the shop is in the mall.') },
      { value: 'map', label: 'Map', content: panel('The shop on the city map.') },
    ],
  },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled'] as const;

const stateItems: TabItem[] = [
  { value: 'open', label: 'Open', content: panel('The open tab.') },
  ...states.map((s) => ({
    value: s,
    label: s,
    count: 4,
    disabled: s === 'Disabled',
    'data-state': s === 'Hover' ? ('hover' as const) : s === 'Focus' ? ('focus' as const) : undefined,
    content: panel(s),
  })),
];

/** Each closed-tab state next to the open tab, in both variants. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-stack">
      <Tabs label="Bar states" items={stateItems} />
      <Tabs label="Link states" variant="link" items={stateItems} />
    </div>
  ),
});
