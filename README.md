# ds-practice

A practice design system for **eStore**, a made-up multimedia shop: Figma → tokens → GitHub → Storybook.

Storybook: https://artmpa3b.github.io/ds-practice/

Font: Inter. Icons: Tabler, only the ones listed in `src/components/atoms/Icon/icons.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run storybook` | Builds the tokens and opens Storybook at http://localhost:6006 |
| `npm run dev` | Demo app made only from system components |
| `npm run tokens` | `tokens/*.json` → `src/styles/generated/*.css` |
| `npm run typecheck` | TypeScript |
| `npm run lint:css` | Token linter: colours, radii, font sizes only from `var(--ds-…)` |
| `npm test` | Every story runs as a test in Chromium, with interaction and a11y checks |

## Tokens: three layers

```
tokens/primitives.json       raw palette and scales      --ds-color-yellow-500
tokens/semantic.base.json    meaning, any theme          --ds-typography-h1, --ds-icon-stroke
tokens/semantic.light.json   meaning, light theme        --ds-color-background-accent
tokens/semantic.dark.json    meaning, dark theme         (same names, other values)
tokens/component.json        per component               --ds-button-height-medium
```

Components use only the semantic and component layers. The theme is the `data-theme`
attribute (`light` / `dark`) on any container.

The JSON is in the W3C DTCG format (`$value`, `$type`), so the Tokens Studio plugin in Figma
can sync it with this repository: Tokens Studio → Settings → Sync → GitHub, path `tokens/`.

## Storybook rules

- Sidebar: Foundations, Atoms, Molecules, Organisms.
- Component page: Docs → Playground (all props as controls) → one story per type.
- A type story is a grid: rows are states (Default, Hover, Focus, Disabled, Loading),
  columns are variants (sizes, with icon). Hover and Focus are static through `data-state`.
- Grid stories have no controls. Only Playground has them.

## CI

- `.github/workflows/ci.yml`: types, token linter, JS lint, story and a11y tests on every PR.
- Visual regression with Chromatic: create a project at chromatic.com, add the repository secret
  `CHROMATIC_PROJECT_TOKEN` and the repository variable `CHROMATIC_ENABLED=true`.
- `.github/workflows/storybook-pages.yml`: publishes Storybook to GitHub Pages on every push to
  `main`. Turn it on in Settings → Pages → Source: GitHub Actions.
