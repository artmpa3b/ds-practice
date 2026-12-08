import { defineMain } from '@storybook/react-vite/node';

const level = (directory: string, titlePrefix: string) => ({
  directory: `../src/${directory}`,
  titlePrefix,
  files: '**/*.@(mdx|stories.@(ts|tsx))',
});

export default defineMain({
  // Sidebar order follows atomic design: Foundations, Atoms, Molecules, Organisms.
  stories: [
    level('foundations', 'Foundations'),
    level('components/atoms', 'Atoms'),
    level('components/molecules', 'Molecules'),
    level('components/organisms', 'Organisms'),
  ],
  addons: ['@chromatic-com/storybook', '@storybook/addon-vitest', '@storybook/addon-a11y', '@storybook/addon-docs', '@storybook/addon-themes'],
  framework: '@storybook/react-vite',
});
