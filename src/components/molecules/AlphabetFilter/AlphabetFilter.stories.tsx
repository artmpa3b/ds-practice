import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { AlphabetFilter } from './AlphabetFilter';

const latin = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '123'];
const cyrillic = [...'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ'];
const available = [...'ABCDEFGHKLMNPRSTW', '123', ...'АБВГДКЛМНПРСТ'];

const meta = preview.meta({
  component: AlphabetFilter,
  tags: ['autodocs'],
  args: { label: 'Artists by first letter', rows: [latin], onChange: fn() },
  argTypes: { rows: { control: false }, available: { control: false } },
});

/** A key with no results is disabled and the arrows skip it. */
export const Playground = meta.story({
  args: { available: [...'ABCDEFGHKLMNPRSTW', '123'] },
  play: async ({ args, canvas, userEvent }) => {
    const all = canvas.getByRole('button', { name: 'All' });
    await expect(all).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', { name: 'I' })).toBeDisabled();

    await userEvent.click(canvas.getByRole('button', { name: 'B' }));
    await expect(args.onChange).toHaveBeenCalledWith('B');
    await expect(canvas.getByRole('button', { name: 'B' })).toHaveAttribute('aria-pressed', 'true');
    await expect(all).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(all);
    await expect(args.onChange).toHaveBeenLastCalledWith(null);
  },
});

/** One key is in the tab order. Left and Right move and skip disabled keys, Home and End go to the ends. */
export const Keyboard = meta.story({
  args: { available: ['A', 'C', '123'] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'All' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', { name: 'A' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', { name: 'C' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('button', { name: '123' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('123');
    await userEvent.keyboard('{Home}');
    await expect(canvas.getByRole('button', { name: 'All' })).toHaveFocus();
  },
});

/** Two alphabets, one row each. */
export const TwoRows = meta.story({
  args: { rows: [cyrillic, latin], available, defaultValue: 'M', allLabel: 'All' },
});

/** Selected, hover, focus and disabled keys. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="sb-stack">
      <AlphabetFilter label="Hover on B" rows={[latin]} defaultValue="A" available={available} data-state={{ key: 'B', state: 'hover' }} />
      <AlphabetFilter label="Focus on C" rows={[latin]} defaultValue="A" available={available} data-state={{ key: 'C', state: 'focus' }} />
      <AlphabetFilter label="Focus on the selected key" rows={[latin]} defaultValue="A" available={available} data-state={{ key: 'A', state: 'focus' }} />
    </div>
  ),
});
