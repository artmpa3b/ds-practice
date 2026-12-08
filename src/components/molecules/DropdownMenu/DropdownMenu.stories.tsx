import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { DropdownMenu } from './DropdownMenu';
import { Menu, type MenuItem } from './Menu';

const sortItems: MenuItem[] = [
  { id: 'popular', label: 'Popular first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'new', label: 'New first' },
  { id: 'rating', label: 'By rating', disabled: true },
];

const meta = preview.meta({
  component: DropdownMenu,
  tags: ['autodocs'],
  args: {
    items: sortItems,
    onSelect: fn(),
    renderTrigger: (props) => (
      <Button {...props} variant="ghost" icon={<Icon name="chevron-down" size="small" />}>
        Sort
      </Button>
    ),
  },
  argTypes: { renderTrigger: { control: false }, items: { control: false } },
});

/** Mouse: a click opens the menu, a choice closes it and gives focus back to the button. */
export const Playground = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: 'Sort' });
    await userEvent.click(trigger);
    const menu = canvas.getByRole('menu', { name: 'Sort' });
    await waitFor(() => expect(menu).toBeVisible());
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(canvas.getByRole('menuitem', { name: 'New first' }));
    await expect(args.onSelect).toHaveBeenCalledWith('new');
    await waitFor(() => expect(menu).not.toBeVisible());
    await expect(trigger).toHaveFocus();
  },
});

/** Keyboard: the arrows wrap, disabled items are skipped, Enter chooses, Escape closes. */
export const Keyboard = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: 'Sort' });
    const item = (name: string) => canvas.getByRole('menuitem', { name });

    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(item('Popular first')).toHaveFocus());
    await userEvent.keyboard('{ArrowUp}');
    await expect(item('New first')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(item('Popular first')).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(item('New first')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.getByRole('menu', { hidden: true })).not.toBeVisible());
    await expect(trigger).toHaveFocus();

    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => expect(item('New first')).toHaveFocus());
    await userEvent.keyboard('{ArrowUp}{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith('price-desc');
    await expect(trigger).toHaveFocus();
  },
});

const accountItems: MenuItem[] = [
  { id: 'orders', label: 'My orders', icon: 'cart' },
  { id: 'wishlist', label: 'Wishlist', icon: 'heart' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
  { id: 'logout', label: 'Log out', icon: 'logout' },
];

export const WithIcons = meta.story({
  args: {
    items: accountItems,
    renderTrigger: (props) => (
      <Button {...props} variant="secondary" icon={<Icon name="user" size="small" />}>
        Account
      </Button>
    ),
  },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled'] as const;

/** The menu panel on its own, with each item state. */
export const ItemStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Menu
      aria-label="Item states"
      onSelect={() => {}}
      items={states.map((s) => ({
        id: s,
        label: s,
        icon: 'cart',
        disabled: s === 'Disabled',
        'data-state': s === 'Hover' ? 'hover' : s === 'Focus' ? 'focus' : undefined,
      }))}
    />
  ),
});
