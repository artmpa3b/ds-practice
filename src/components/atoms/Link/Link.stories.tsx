import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Text } from '../Text';
import { Link, type LinkVariant } from './Link';

const meta = preview.meta({
  component: Link,
  tags: ['autodocs'],
  args: { href: '#', children: 'Our stores' },
  argTypes: { 'data-state': { control: false } },
});

export const Playground = meta.story({
  args: { variant: 'default' },
});

const states = ['Default', 'Hover', 'Focus'] as const;
const stateAttr = (state: (typeof states)[number]) =>
  state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined;

/** Rows are states; columns are the text sizes a link sits in, and the external variant. */
const StateGrid = ({ variant }: { variant: LinkVariant }) => (
  <table className="sb-grid">
    <thead>
      <tr>
        <th>state</th>
        <th>compact</th>
        <th>body</th>
        <th>external</th>
      </tr>
    </thead>
    <tbody>
      {states.map((state) => (
        <tr key={state}>
          <th scope="row">{state}</th>
          <td>
            <Text variant="compact" as="span">
              <Link variant={variant} href="#" data-state={stateAttr(state)}>
                Our stores
              </Link>
            </Text>
          </td>
          <td>
            <Text as="span">
              <Link variant={variant} href="#" data-state={stateAttr(state)}>
                Our stores
              </Link>
            </Text>
          </td>
          <td>
            <Text variant="compact" as="span">
              <Link variant={variant} href="#" external data-state={stateAttr(state)}>
                Prototype
              </Link>
            </Text>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export const Default = meta.story({
  render: () => <StateGrid variant="default" />,
  parameters: { controls: { disable: true } },
});

export const Subtle = meta.story({
  render: () => <StateGrid variant="subtle" />,
  parameters: { controls: { disable: true } },
});

export const External = meta.story({
  args: { href: 'https://example.com', external: true, children: 'Prototype' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Prototype (opens in a new tab)' });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  },
});
