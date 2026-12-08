import { expect, fn } from 'storybook/test';
import { categories } from '../../../../.storybook/fixtures';
import preview from '../../../../.storybook/preview';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { DropdownMenu } from '../../molecules/DropdownMenu';
import { CategoryNav } from '../CategoryNav';
import { Header } from './Header';

const links = [
  { label: 'Our shops', href: '#shops' },
  { label: 'About', href: '#about' },
  { label: 'News', href: '#news' },
  { label: 'Help', href: '#help' },
];

const more = (
  <DropdownMenu
    items={[
      { id: 'delivery', label: 'Delivery' },
      { id: 'payment', label: 'Payment' },
      { id: 'returns', label: 'Returns' },
    ]}
    onSelect={() => {}}
    renderTrigger={(props) => (
      <Button {...props} variant="ghost" size="small" icon={<Icon name="chevron-down" size="small" />}>
        Menu
      </Button>
    )}
  />
);

const meta = preview.meta({
  component: Header,
  tags: ['autodocs'],
  parameters: { bleed: true },
  args: {
    links,
    currentHref: '#news',
    topExtra: more,
    city: { name: 'Riverside', onChange: fn() },
    phone: '8 (800) 555-01-23',
    cart: { count: 3, href: '#cart' },
    user: { name: 'Alex Morgan', onLogOut: fn() },
    onSearch: fn(),
  },
  argTypes: { links: { control: false }, topExtra: { control: false }, promo: { control: false } },
});

/** The search is a search landmark; Enter sends the query. The cart link says what it counts. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('link', { name: 'News' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('link', { name: /eStore/ })).toHaveAttribute('href', '/');

    await userEvent.type(canvas.getByRole('searchbox', { name: 'Search products' }), '  harbor {Enter}');
    await expect(args.onSearch).toHaveBeenCalledWith('harbor');

    const cart = canvas.getByRole('link', { name: '3 items' });
    await expect(cart).toHaveAccessibleDescription('Your cart:');

    await userEvent.click(canvas.getByRole('button', { name: 'Riverside' }));
    await expect(args.city?.onChange).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole('button', { name: 'Log out' }));
    await expect(args.user?.onLogOut).toHaveBeenCalledOnce();
  },
});

/** Signed out: the account block is a sign-in link. */
export const SignedOut = meta.story({
  args: { user: undefined, cart: { count: 1, href: '#cart' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: '1 item' })).toBeInTheDocument();
  },
});

/** The full frame of a page: the header and the category bar under it. */
export const WithCategoryBar = meta.story({
  parameters: { controls: { disable: true } },
  globals: { backgrounds: { value: 'page' } },
  render: (args) => (
    <div>
      <Header {...args} />
      <CategoryNav items={categories} current="games" onItemClick={(_id, event) => event.preventDefault()} />
    </div>
  ),
});
