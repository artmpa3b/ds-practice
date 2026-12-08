import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { SideMenu, type SideMenuItem } from './SideMenu';

const help: SideMenuItem[] = [
  { id: 'orders', label: 'Orders and delivery', href: '#orders' },
  { id: 'payment', label: 'Payment', href: '#payment' },
  { id: 'returns', label: 'Returns', href: '#returns' },
  { id: 'bonus', label: 'Bonus program', href: '#bonus' },
  { id: 'contacts', label: 'Contacts', href: '#contacts' },
];

const catalog: SideMenuItem[] = [
  { id: 'music', label: 'Music', href: '#music', icon: 'music', count: 1240 },
  { id: 'movies', label: 'Movies', href: '#movies', icon: 'movie', count: 860 },
  { id: 'games', label: 'Games', href: '#games', icon: 'gamepad', count: 312 },
  { id: 'books', label: 'Books', href: '#books', icon: 'book', count: 2045 },
];

const meta = preview.meta({
  component: SideMenu,
  tags: ['autodocs'],
  args: { title: 'Help', items: help, current: 'payment', onItemClick: fn((_id, event) => event.preventDefault()) },
  argTypes: {
    items: { control: false },
    current: { control: 'select', options: help.map((i) => i.id) },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
});

/** A navigation landmark named by its caption. The current page has `aria-current="page"`. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('navigation', { name: 'Help' })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: 'Payment' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('link', { name: 'Returns' }));
    await expect(args.onItemClick).toHaveBeenCalledWith('returns', expect.anything());
  },
});

/** With icons and counts. */
export const WithIconsAndCounts = meta.story({
  args: { title: 'Catalog', items: catalog, current: 'movies' },
  argTypes: { current: { control: 'select', options: catalog.map((i) => i.id) } },
});

function RoutedMenu() {
  const [current, setCurrent] = useState('orders');

  return (
    <SideMenu
      title="Help"
      items={help}
      current={current}
      onItemClick={(id, event) => {
        event.preventDefault();
        setCurrent(id);
      }}
    />
  );
}

/** The app routes on a click and moves the current mark. */
export const Routed = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <RoutedMenu />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Contacts' }));
    await expect(canvas.getByRole('link', { name: 'Contacts' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('link', { name: 'Orders and delivery' })).not.toHaveAttribute('aria-current');
  },
});

/** Default, hover, focus, current and focus on the current item. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <SideMenu
      title="States"
      current="current"
      items={[
        { id: 'default', label: 'Default', href: '#default' },
        { id: 'hover', label: 'Hover', href: '#hover', 'data-state': 'hover' },
        { id: 'focus', label: 'Focus', href: '#focus', 'data-state': 'focus' },
        { id: 'current', label: 'Current', href: '#current', count: 12 },
        { id: 'count', label: 'With count', href: '#count', count: 12 },
      ]}
    />
  ),
});
