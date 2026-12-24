import js from '@eslint/js';

export default [
  { ignores: ['dist/'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: { document: 'readonly', __APP_VERSION__: 'readonly' },
    },
  },
];
