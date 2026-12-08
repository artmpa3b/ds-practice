import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Logo, type LogoSize } from './Logo';

const meta = preview.meta({
  component: Logo,
  tags: ['autodocs'],
});

export const Playground = meta.story({
  args: { variant: 'full', size: 'medium' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'eStore' })).toBeInTheDocument();
  },
});

const sizes: LogoSize[] = ['small', 'medium', 'large'];

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--ds-space-6)', justifyItems: 'start' }}>
      {sizes.map((size) => (
        <div key={size} style={{ display: 'flex', gap: 'var(--ds-space-6)', alignItems: 'center' }}>
          <Logo size={size} />
          <Logo size={size} variant="mark" />
        </div>
      ))}
    </div>
  ),
});
