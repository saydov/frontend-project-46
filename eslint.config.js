import js from '@eslint/js';
import { configs, plugins } from 'eslint-config-airbnb-extended';

export default [
  { ignores: ['coverage/'] },
  js.configs.recommended,
  plugins.stylistic,
  plugins.importX,
  plugins.node,
  ...configs.base.recommended,
  ...configs.node.recommended,
  {
    languageOptions: { parserOptions: { ecmaVersion: 'latest' } },
    rules: {
      // ESM in Node needs full relative paths with extensions
      'import-x/extensions': ['error', 'ignorePackages'],
      'import-x/no-useless-path-segments': ['error', { commonjs: true }],
      // genDiff is synchronous by contract, CLI prints to stdout
      'n/no-sync': 'off',
      'no-console': 'off',
    },
  },
];
