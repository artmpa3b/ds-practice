import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/styles/index.css';
import './preview.css';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  initialGlobals: { backgrounds: { value: 'page' } },
  decorators: [
    (Story, { viewMode }) => (
      <div className={viewMode === 'docs' ? 'sb-surface sb-surface--docs' : 'sb-surface'}>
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
