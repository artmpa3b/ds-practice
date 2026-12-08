/**
 * Token linter: colours, radii, font sizes and durations in components come only from
 * design tokens (var(--ds-…)). Generated token files are the one place for raw values.
 */
export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['src/styles/generated/**', 'storybook-static/**', 'dist/**'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'oklch', 'lab', 'lch'],
    'declaration-property-value-allowed-list': {
      '/^(color|background|background-color|border-color|outline-color|fill|stroke)$/': [
        '/^var\\(--ds-/',
        'transparent',
        'currentcolor',
        'inherit',
        'none',
      ],
      '/^(border-radius|font-size|font-weight|font-family|gap|transition)$/': ['/^var\\(--ds-/', '0', 'inherit'],
    },
    'selector-class-pattern': null,
    'keyframes-name-pattern': null,
    'import-notation': 'string',
  },
};
