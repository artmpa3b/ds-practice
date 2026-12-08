import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Text, type TextTone, type TextVariant } from './Text';

const meta = preview.meta({
  component: Text,
  tags: ['autodocs'],
  args: { children: 'Autumn sale: games and films up to 30% off' },
});

export const Playground = meta.story({
  args: { variant: 'body', tone: 'primary' },
});

const variants: TextVariant[] = ['display', 'h1', 'h2', 'h3', 'body', 'body-bold', 'compact', 'compact-bold', 'caption', 'caption-bold'];
// `disabled` is left out on purpose: its low contrast is allowed only inside a disabled control.
const tones: TextTone[] = ['primary', 'secondary', 'link', 'danger', 'success'];

/** The full type scale. Headings render as heading tags, so the document outline stays correct. */
export const Scale = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--ds-space-4)' }}>
      {variants.map((variant) => (
        <Text key={variant} variant={variant} as="div">
          {variant} · Autumn sale
        </Text>
      ))}
    </div>
  ),
});

export const Tones = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--ds-space-2)' }}>
      {tones.map((tone) => (
        <Text key={tone} tone={tone}>
          {tone}: 3 items in the cart
        </Text>
      ))}
    </div>
  ),
});

export const HeadingTag = meta.story({
  args: { variant: 'h2', children: 'Store news' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2, name: 'Store news' })).toBeInTheDocument();
  },
});
