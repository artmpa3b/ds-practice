import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/styles/index.css';
import './preview.css';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // Components sit on cards, as in the mockups. The gray page holds only page titles.
  initialGlobals: { backgrounds: { value: 'surface' } },
  decorators: [
    // The wrapper paints the chosen background itself, so the test runner checks contrast on it too.
    // `bleed` drops the padding, for pages and bars that fill the window.
    (Story, { viewMode, globals, parameters }) => (
      <div
        className={['sb-surface', viewMode === 'docs' && 'sb-surface--docs', parameters.bleed && 'sb-surface--bleed']
          .filter(Boolean)
          .join(' ')}
        data-background={globals.backgrounds?.value === 'page' ? 'page' : 'surface'}
      >
        <Story />
      </div>
    ),
    // The tokens switch on data-theme; on <html> it reaches every story and the canvas background.
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    backgrounds: {
      options: {
        page: { name: 'background-page', value: 'var(--ds-color-background-page)' },
        surface: { name: 'background-surface', value: 'var(--ds-color-background-surface)' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
