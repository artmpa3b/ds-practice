import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { BottomBar, type BottomBarItem } from './BottomBar';

const meta = preview.meta({
  component: BottomBar,
  tags: ['autodocs'],
  parameters: { bleed: true },
  args: {
    items: [
      { id: 'viewed', label: 'Viewed', icon: 'eye', count: 15, expanded: false, controls: 'viewed-panel' },
      { id: 'favorites', label: 'Favorites', icon: 'heart', count: 5, expanded: false, controls: 'favorites-panel' },
      { id: 'help', label: 'Online help', icon: 'message' },
    ],
    onItemClick: fn(),
    onBackToTop: fn(),
  },
  argTypes: { items: { control: false } },
});

/** Items that open a panel say whether it is open. "Online help" only acts, so it has no caret. */
export const Playground = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('region', { name: 'Shortcuts' })).toBeInTheDocument();
    const viewed = canvas.getByRole('button', { name: /Viewed/ });
    await expect(viewed).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getByRole('button', { name: 'Online help' })).not.toHaveAttribute('aria-expanded');
    await userEvent.click(viewed);
    await expect(args.onItemClick).toHaveBeenCalledWith('viewed');
    await userEvent.click(canvas.getByRole('button', { name: 'Back to top' }));
    await expect(args.onBackToTop).toHaveBeenCalledOnce();
  },
});

function PageWithBar() {
  const [open, setOpen] = useState<string | null>(null);
  const items: BottomBarItem[] = [
    { id: 'viewed', label: 'Viewed', icon: 'eye', count: 15, expanded: open === 'viewed', controls: 'viewed-panel' },
    { id: 'favorites', label: 'Favorites', icon: 'heart', count: 5, expanded: open === 'favorites', controls: 'favorites-panel' },
    { id: 'help', label: 'Online help', icon: 'message' },
  ];
  const scroller = (button: HTMLElement | null) => button?.closest('[data-scroller]');

  return (
    <div data-scroller style={{ height: 320, overflow: 'auto', background: 'var(--ds-color-background-page)' }}>
      <div style={{ display: 'grid', gap: 16, padding: 16 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ height: 64, background: 'var(--ds-color-background-surface)', borderRadius: 4 }} />
        ))}
      </div>
      {['viewed', 'favorites'].map((id) => (
        <div
          key={id}
          id={`${id}-panel`}
          hidden={open !== id}
          style={{ position: 'sticky', bottom: 48, padding: 16, background: 'var(--ds-color-background-surface)' }}
        >
          The {id} products.
        </div>
      ))}
      <BottomBar
        items={items}
        onItemClick={(id) => setOpen((current) => (current === id || id === 'help' ? null : id))}
        onBackToTop={() => scroller(document.querySelector('.ds-bottom-bar__top'))?.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
}

/** The bar sticks to the bottom while the page scrolls. "Viewed" and "Favorites" open their panels above it. */
export const InPage = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithBar />,
  play: async ({ canvas, userEvent }) => {
    const favorites = canvas.getByRole('button', { name: /Favorites/ });
    await userEvent.click(favorites);
    await expect(favorites).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText('The favorites products.')).toBeVisible();
    await userEvent.click(favorites);
    await expect(favorites).toHaveAttribute('aria-expanded', 'false');
  },
});

/** Default, hover, focus and open items. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  args: {
    items: [
      { id: 'default', label: 'Default', icon: 'eye', count: 15, expanded: false },
      { id: 'hover', label: 'Hover', icon: 'heart', count: 5, expanded: false, 'data-state': 'hover' },
      { id: 'focus', label: 'Focus', icon: 'message', 'data-state': 'focus' },
      { id: 'open', label: 'Open', icon: 'eye', count: 15, expanded: true },
    ],
  },
});
