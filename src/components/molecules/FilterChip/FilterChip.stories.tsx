import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { DropdownMenu } from '../DropdownMenu';
import { FilterChip, FilterChipGroup, type FilterChipProps, type FilterChipSize } from './FilterChip';

const meta = preview.meta({
  component: FilterChip,
  tags: ['autodocs'],
  args: { children: 'On sale', onClick: fn() },
  argTypes: { 'data-state': { control: false } },
});

function ToggleChip(props: FilterChipProps) {
  const [selected, setSelected] = useState(props.selected ?? false);

  return (
    <FilterChip
      {...props}
      selected={selected}
      onClick={(event) => {
        setSelected((s) => !s);
        props.onClick?.(event);
      }}
    />
  );
}

/** A toggle chip: a click turns the filter on, a second click turns it off. */
export const Playground = meta.story({
  render: (args) => <ToggleChip {...args} />,
  play: async ({ canvas, userEvent }) => {
    const chip = canvas.getByRole('button', { name: 'On sale' });
    await expect(chip).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute('aria-pressed', 'true');
    await userEvent.keyboard(' ');
    await expect(chip).toHaveAttribute('aria-pressed', 'false');
  },
});

const states = ['Default', 'Hover', 'Focus', 'Disabled'] as const;
type State = (typeof states)[number];

const stateProps = (state: State) => ({
  'data-state': state === 'Hover' ? ('hover' as const) : state === 'Focus' ? ('focus' as const) : undefined,
  disabled: state === 'Disabled',
});

const columns: { name: string; props: Partial<FilterChipProps>; label: string }[] = [
  { name: 'off', props: {}, label: 'On sale' },
  { name: 'on', props: { selected: true }, label: 'On sale' },
  { name: 'with icon', props: { icon: 'percent' }, label: 'Discounts' },
  { name: 'menu', props: { hasMenu: true }, label: 'Genre' },
  { name: 'menu, value chosen', props: { hasMenu: true, selected: true }, label: 'Action' },
];

/** Rows are states, columns are variants. Every row has every column. */
const StateGrid = ({ size }: { size: FilterChipSize }) => (
  <table className="sb-grid">
    <thead>
      <tr>
        <th>state</th>
        {columns.map((c) => (
          <th key={c.name}>{c.name}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {states.map((state) => (
        <tr key={state}>
          <th scope="row">{state}</th>
          {columns.map((c) => (
            <td key={c.name}>
              <FilterChip size={size} {...c.props} {...stateProps(state)}>
                {c.label}
              </FilterChip>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export const Medium = meta.story({
  render: () => <StateGrid size="medium" />,
  parameters: { controls: { disable: true } },
});

export const Large = meta.story({
  render: () => <StateGrid size="large" />,
  parameters: { controls: { disable: true } },
});

const genres = [
  { id: 'all', label: 'All genres' },
  { id: 'action', label: 'Action' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'racing', label: 'Racing' },
];

function GenreChip({ size }: { size?: FilterChipSize }) {
  const [genre, setGenre] = useState('all');
  const chosen = genres.find((g) => g.id === genre);

  return (
    <DropdownMenu
      items={genres}
      onSelect={setGenre}
      renderTrigger={(props) => (
        <FilterChip {...props} hasMenu size={size} selected={genre !== 'all'}>
          {genre === 'all' ? 'Genre' : chosen?.label}
        </FilterChip>
      )}
    />
  );
}

/** A menu chip opens the values of one filter. When a value is chosen, the chip shows it and turns dark. */
export const WithMenu = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <GenreChip />,
  play: async ({ canvas, userEvent }) => {
    const chip = canvas.getByRole('button', { name: 'Genre' });
    await expect(chip).not.toHaveAttribute('aria-pressed');
    await expect(chip).toHaveAttribute('aria-haspopup', 'menu');
    await userEvent.click(chip);
    await waitFor(() => expect(canvas.getByRole('menu')).toBeVisible());
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Strategy' }));
    await expect(chip).toHaveTextContent('Strategy');
    await expect(chip).toHaveClass('ds-filter-chip--selected');
  },
});

/** The catalog filter bar: menu chips, toggles and an action with an icon in one wrapping row. */
export const Group = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <FilterChipGroup label="Catalog filters">
      <GenreChip size="large" />
      <ToggleChip size="large">On sale</ToggleChip>
      <ToggleChip size="large">Pre-orders</ToggleChip>
      <ToggleChip size="large" icon="star" selected>
        Top rated
      </ToggleChip>
    </FilterChipGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Catalog filters' });
    await expect(group).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Top rated' })).toHaveAttribute('aria-pressed', 'true');
  },
});
