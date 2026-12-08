import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Icon, type IconSize } from './Icon';
import { iconNames } from './icons';

const meta = preview.meta({
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'cart' },
  argTypes: { name: { control: 'select', options: iconNames } },
});

export const Playground = meta.story({
  args: { size: 'medium' },
});

const sizes: IconSize[] = ['small', 'medium', 'large'];

/** Every size keeps the same line width. */
export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ds-space-6)', alignItems: 'center' }}>
      {sizes.map((size) => (
        <Icon key={size} name="gamepad" size={size} />
      ))}
    </div>
  ),
});

export const WithLabel = meta.story({
  args: { name: 'heart', label: 'Add to favourites' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Add to favourites' })).toBeInTheDocument();
  },
});
