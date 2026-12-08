import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { categories } from '../../../../.storybook/fixtures';
import { CategoryNav } from './CategoryNav';

const meta = preview.meta({
  component: CategoryNav,
  tags: ['autodocs'],
  parameters: { bleed: true },
  args: { items: categories, current: 'movies', onItemClick: fn((_id, event) => event.preventDefault()) },
  argTypes: {
    items: { control: false },
    current: { control: 'select', options: categories.map((c) => c.id) },
  },
});

/** A navigation landmark. The current section has a lighter background and `aria-current="page"`. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('navigation', { name: 'Catalog' })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: 'Movies' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('link', { name: 'Music' }));
    await expect(args.onItemClick).toHaveBeenCalledWith('music', expect.anything());
  },
});

/** A narrow screen scrolls the bar sideways instead of wrapping it. */
export const Narrow = meta.story({
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
});

/** Default, hover, focus, current and highlighted items. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  args: {
    current: 'current',
    items: [
      { id: 'default', label: 'Default', href: '#default', icon: 'gamepad' },
      { id: 'hover', label: 'Hover', href: '#hover', icon: 'disc', 'data-state': 'hover' },
      { id: 'focus', label: 'Focus', href: '#focus', icon: 'gift', 'data-state': 'focus' },
      { id: 'current', label: 'Current', href: '#current', icon: 'movie' },
      { id: 'highlight', label: 'Highlight', href: '#highlight', highlight: true },
    ],
  },
});
