import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.browser,
        ...globals.node,
        google: 'readonly',
      },
    },
    rules: {
      'no-param-reassign': 0,
      'no-shadow': 'off',
      'no-new': 'off',
    },
  },
  {
    files: ['**/*.mjs'],
    languageOptions: {
      sourceType: 'module',
    },
  },
  {
    ignores: ['dist/**', 'oldsite/**'],
  },
];
