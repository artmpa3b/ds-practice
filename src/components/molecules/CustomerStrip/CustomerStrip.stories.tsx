import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { CustomerStrip } from './CustomerStrip';

const meta = preview.meta({
  component: CustomerStrip,
  tags: ['autodocs'],
  args: { name: 'Alex Morgan', changeHref: '#contact' },
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <CustomerStrip {...args} />
    </div>
  ),
});

/** The customer's name with a link to change the delivery contact. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Change the delivery contact' })).toHaveAttribute('href', '#contact');
  },
});

/** Without the link, when the contact cannot change on this step. */
export const NameOnly = meta.story({
  args: { changeHref: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link')).not.toBeInTheDocument();
  },
});
