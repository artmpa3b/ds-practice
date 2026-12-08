import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Button, type ButtonSize, type ButtonVariant } from './Button';
import './Button.stories.css';

const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1.5 2h2l1.6 8h7.4l1.5-5.5H4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="6" cy="13" r="1" fill="currentColor" />
    <circle cx="12" cy="13" r="1" fill="currentColor" />
  </svg>
);

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Add to cart', onClick: fn() },
  argTypes: {
    icon: { control: false },
    'data-state': { control: false },
  },
});

export const Playground = meta.story({
  args: { variant: 'primary', size: 'medium' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

const sizes: ButtonSize[] = ['small', 'medium', 'large'];
const states = ['Default', 'Hover', 'Focus', 'Disabled', 'Loading'] as const;
type State = (typeof states)[number];

const stateProps = (state: State) => ({
  'data-state': state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined,
  disabled: state === 'Disabled',
  loading: state === 'Loading',
});

/** Rows are states, columns are variants. Every row has every column. */
const StateGrid = ({ variant }: { variant: ButtonVariant }) => (
  <table className="sb-grid">
    <thead>
      <tr>
        <th>state</th>
        {sizes.map((size) => (
          <th key={size}>{size}</th>
        ))}
        <th>with icon</th>
      </tr>
    </thead>
    <tbody>
      {states.map((state) => (
        <tr key={state}>
          <th scope="row">{state}</th>
          {sizes.map((size) => (
            <td key={size}>
              <Button variant={variant} size={size} {...stateProps(state)}>
                Add to cart
              </Button>
            </td>
          ))}
          <td>
            <Button variant={variant} icon={<CartIcon />} {...stateProps(state)}>
              Add to cart
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const gridParameters = { controls: { disable: true } };

export const Primary = meta.story({
  render: () => <StateGrid variant="primary" />,
  parameters: gridParameters,
});

export const Secondary = meta.story({
  render: () => <StateGrid variant="secondary" />,
  parameters: gridParameters,
});

export const Ghost = meta.story({
  render: () => <StateGrid variant="ghost" />,
  parameters: gridParameters,
});

export const LoadingState = meta.story({
  name: 'Loading',
  args: { variant: 'primary', loading: true },
  play: async ({ canvas }) => {
    // The label is hidden visually, but the button must keep its accessible name.
    const button = canvas.getByRole('button', { name: 'Add to cart' });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toBeDisabled();
  },
});

export const CssCheck = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Add to cart' });
    // Primary uses --ds-color-background-accent → --ds-color-yellow-500 (#ffbe00).
    // Fails if the generated token CSS did not load.
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(255, 190, 0)');
  },
});
