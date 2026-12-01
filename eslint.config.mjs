import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['lib/', 'example/', 'website/', 'node_modules/', 'coverage/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      // Optional peers are resolved lazily with require().
      '@typescript-eslint/no-require-imports': 'off',
      // Reanimated shared values are written through `.value` inside worklets,
      // which the React Compiler rule reports as mutation of immutable values.
      'react-hooks/immutability': 'off',
      'no-restricted-properties': [
        'error',
        {
          object: 'StyleSheet',
          property: 'absoluteFillObject',
          message:
            'Removed in React Native 0.88 (spreading it silently drops the layout). Use absoluteFill from src/lib/styles.',
        },
      ],
    },
  },
  {
    files: ['**/__tests__/**'],
    languageOptions: { globals: { ...globals.jest } },
  },
  {
    files: ['*.js', 'scripts/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: { ...globals.node, ...globals.jest } },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  prettier
);
