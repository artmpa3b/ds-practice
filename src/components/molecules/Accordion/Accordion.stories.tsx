import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { Accordion, AccordionItem } from './Accordion';

const faq = [
  {
    q: 'How do I add a product to the cart?',
    a: 'Open the product and press "Add to cart". The cart in the header shows the number of items.',
  },
  {
    q: 'How do I change the number of items in the cart?',
    a: 'Type the new number in the "Quantity" field and press "Update". The total changes at once.',
  },
  { q: 'Which delivery options are there?', a: 'Courier, pick-up in a shop and post.' },
  { q: 'Which payment methods are there?', a: 'Bank card, cash to the courier and bank transfer.' },
];

const meta = preview.meta({
  component: Accordion,
  subcomponents: { AccordionItem },
  tags: ['autodocs'],
  args: {
    exclusive: false,
    children: faq.map((f) => (
      <AccordionItem key={f.q} title={f.q}>
        <p>{f.a}</p>
      </AccordionItem>
    )),
  },
  argTypes: { children: { control: false } },
});

/** The summary is a native button: a click, Enter or Space opens and closes the item. */
export const Playground = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const first = canvasElement.querySelector('details');
    await userEvent.click(canvas.getByText(faq[0].q));
    await expect(first).toHaveAttribute('open');
    await expect(canvas.getByText(faq[0].a)).toBeVisible();
    await userEvent.click(canvas.getByText(faq[0].q));
    await expect(first).not.toHaveAttribute('open');
  },
});

/** With `exclusive`, opening one item closes the item that was open. */
export const Exclusive = meta.story({
  args: { exclusive: true },
  render: (args) => (
    <Accordion {...args}>
      {faq.map((f, i) => (
        <AccordionItem key={f.q} title={f.q} defaultOpen={i === 0}>
          <p>{f.a}</p>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const items = canvasElement.querySelectorAll('details');
    await expect(items[0]).toHaveAttribute('open');
    await userEvent.click(canvas.getByText(faq[1].q));
    await expect(items[1]).toHaveAttribute('open');
    await expect(items[0]).not.toHaveAttribute('open');
  },
});

const states = ['Default', 'Hover', 'Focus'] as const;

/** Rows are states, columns are closed and open. */
export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="sb-grid">
      <thead>
        <tr>
          <th>state</th>
          <th>closed</th>
          <th>open</th>
        </tr>
      </thead>
      <tbody>
        {states.map((s) => (
          <tr key={s}>
            <th scope="row">{s}</th>
            {[false, true].map((open) => (
              <td key={String(open)}>
                <AccordionItem
                  title="Which delivery options are there?"
                  defaultOpen={open}
                  data-state={s === 'Hover' ? 'hover' : s === 'Focus' ? 'focus' : undefined}
                >
                  <p>Courier, pick-up in a shop and post.</p>
                </AccordionItem>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});
