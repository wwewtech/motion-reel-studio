import js from '@eslint/js';
import babelParser from '@babel/eslint-parser';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

/**
 * Flat ESLint config.
 *
 * The project uses TypeScript 7, which typescript-eslint does not support yet
 * (it refuses to load with a clear error). Types are checked by `tsc --strict`
 * anyway, so ESLint only runs the syntax-level rules with Babel's parser —
 * JavaScript/JSX rules, TypeScript syntax via parser plugins, and the React
 * hooks rules. No type-aware linting is attempted.
 */
export default [
  {
    ignores: [
      'dist/**',
      'coverage/**',
      'node_modules/**',
      'renders/**',
      'release/**',
      '.taste-skill/**',
      '.taste-skill-cache/**',
      'skills/**',
      'public/**',
      'src/library/*Data.ts',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        filePath: 'src/file.tsx',
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ['typescript', 'jsx'] },
        },
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // TypeScript itself rejects unknown identifiers, and the syntax-only
      // parser reports type positions as references. `tsc --strict` is the
      // authority for `no-undef`; keep the rule for the plain .mjs tools below.
      'no-undef': 'off',
      'no-unused-vars': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    files: ['tools/**/*.mjs', '*.config.{js,ts}'],
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      'no-console': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
    },
  },
];
