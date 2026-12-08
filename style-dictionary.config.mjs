import StyleDictionary from 'style-dictionary';

const buildPath = 'src/styles/generated/';

// Light theme also carries primitives and component tokens, so it is the full set.
const light = new StyleDictionary({
  source: ['tokens/primitives.json', 'tokens/semantic.base.json', 'tokens/component.json', 'tokens/semantic.light.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'ds',
      buildPath,
      files: [
        {
          destination: 'tokens.light.css',
          format: 'css/variables',
          options: { selector: ':root, [data-theme="light"]', outputReferences: true },
        },
      ],
    },
  },
});

// Dark theme only overrides the semantic layer; primitives stay in the light file.
const dark = new StyleDictionary({
  // References to primitives are filtered out on purpose: the light file defines them.
  log: { warnings: 'disabled' },
  include: ['tokens/primitives.json', 'tokens/semantic.base.json', 'tokens/component.json'],
  source: ['tokens/semantic.dark.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'ds',
      buildPath,
      files: [
        {
          destination: 'tokens.dark.css',
          format: 'css/variables',
          filter: (token) => token.filePath.endsWith('semantic.dark.json'),
          options: { selector: '[data-theme="dark"]', outputReferences: true },
        },
      ],
    },
  },
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();
