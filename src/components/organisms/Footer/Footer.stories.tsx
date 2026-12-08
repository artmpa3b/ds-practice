import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Footer } from './Footer';

const banner = (n: number) => (
  <div
    style={{
      display: 'grid',
      placeItems: 'center',
      height: 96,
      background: 'var(--ds-color-background-inset)',
      color: 'var(--ds-color-text-secondary)',
      borderRadius: 4,
    }}
  >
    Banner {n}
  </div>
);

const about = [
  <p key="1">
    eStore sells games, software, movies, music and books, on discs and as downloads. Shops in twelve cities take orders for
    pick-up the same day, and couriers deliver to the door.
  </p>,
  <p key="2">
    Preorders come with a gift on release day. Bonus points from every order pay for up to half of the next one. Questions about
    an order go to the online help, every day from 9:00 to 21:00.
  </p>,
];

const meta = preview.meta({
  component: Footer,
  tags: ['autodocs'],
  parameters: { bleed: true },
  args: {
    banners: [banner(1), banner(2), banner(3), banner(4)],
    copyright: '© 2012–2026 eStore',
    legal: 'All rights reserved.',
    city: { name: 'Riverside', onChange: fn() },
    phone: '8 (800) 555-01-23',
    socials: [
      { label: 'Facebook', href: '#facebook', icon: 'facebook' },
      { label: 'X', href: '#x', icon: 'x' },
      { label: 'Telegram', href: '#telegram', icon: 'telegram' },
      { label: 'RSS', href: '#rss', icon: 'rss' },
    ],
    about,
  },
  argTypes: { banners: { control: false }, about: { control: false }, socials: { control: false } },
});

/** A contentinfo landmark. The social icons are links named by the network; the phone link dials. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('contentinfo')).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: '8 (800) 555-01-23' })).toHaveAttribute('href', 'tel:88005550123');
    await expect(canvas.getByRole('link', { name: 'Telegram' })).toHaveAttribute('href', '#telegram');
    await userEvent.click(canvas.getByRole('button', { name: 'Riverside' }));
    await expect(args.city?.onChange).toHaveBeenCalledOnce();
  },
});

/** Only the required copyright and the store details. */
export const Compact = meta.story({
  args: { banners: [], about: [], legal: undefined },
});
