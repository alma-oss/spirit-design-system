import { fixupConfigRules, fixupPluginRules } from '@eslint/compat';
import { FlatCompat } from '@eslint/eslintrc';
import eslintNextPlugin from '@next/eslint-plugin-next';
import spiritConfig from 'eslint-config-spirit';
import spiritConfigPrettier from 'eslint-config-spirit/prettier';
// eslint-disable-next-line import/no-extraneous-dependencies
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

export default [
  {
    // # .eslintignore
    ignores: [
      // # NOTE:
      // # The following directives are only relevant when linting the whole
      // # project directory, ie. running `eslint .` ⚠️
      // # If you compile JavaScript into some output folder, exclude it here

      // Generated files or folders
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/.coverage/**',
      '**/.next/**',
      'next-env.d.ts',

      // # Highly recommended to re-include JavaScript dotfiles to lint them
      // # (This will cause .*rc.js to be linted by ESLint 🤘)
      '!.*.js',

      // # Some tools use this pattern for their configuration files. Lint them!
      '!*.config.js',

      // Exclude JSON files from being linted
      // @TODO: use `eslint-plugin-jsonc` to lint JSON files properly
      // @see: https://github.com/alma-oss/spirit-design-system/issues/2243
      '**/*.json',
    ],
  },
  {
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.eslint.json',
        },
      },
    },
  },
  ...spiritConfig,
  ...fixupConfigRules(
    compat.extends(
      '@lmc-eu/eslint-config-react',
      '@lmc-eu/eslint-config-typescript',
      '@lmc-eu/eslint-config-typescript/react',
      '@lmc-eu/eslint-config-jest',
    ),
  ),
  ...spiritConfigPrettier,
  eslintNextPlugin.configs.recommended,
  {
    plugins: {
      'react-refresh': fixupPluginRules(reactRefresh),
    },

    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        project: './tsconfig.eslint.json',
      },
      globals: {
        ...globals.jest,
      },
    },
    // @TODO: remove `files` and `plugins` when all configs are flat
    files: ['**/*.{js,mjs,cjs,ts,tsx,mts,cts}'],

    rules: {
      // Next.js page exports (generateStaticParams, metadata, …) are allowed by the plugin's next preset.
      // @see: https://github.com/ArnaudBarre/eslint-plugin-react-refresh
      'react-refresh/only-export-components': [
        'warn',
        reactRefresh.configs.next.rules['react-refresh/only-export-components'][1],
      ],
      // we like to use props spreading for additional props in this case
      'react/jsx-props-no-spreading': 'off', // Used inside HOC, that is fine.
      // prefer arrow function over function expression
      'react/function-component-definition': [
        'warn',
        { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
      ],
      // we have missing displayName attribute in our components
      // it is good for debugging
      // @see: https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/display-name.md
      'react/display-name': 'off',
      // ignore UNSTABLE_ prefix in component names
      'react/jsx-pascal-case': [
        'error',
        {
          allowAllCaps: true,
          ignore: ['UNSTABLE_*'],
        },
      ],
      // ignore UNSAFE and UNSTABLE_ prefixes
      camelcase: [
        'error',
        {
          properties: 'never',
          ignoreDestructuring: false,
          allow: ['^UNSAFE_', '^UNSTABLE_'],
        },
      ],
      // allow ++ in for loops
      'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
      // allow reassign in properties
      'no-param-reassign': ['warn', { props: false }],
      /**
       * Shared code does not import domains or app routes.
       * App routes use the llms feature only through its public index.
       *
       * @see { @link https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/no-restricted-paths.md }
       */
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            { target: './src/config', from: './src/domains' },
            { target: './src/config', from: './src/app' },
            { target: './src/utils', from: './src/domains' },
            { target: './src/utils', from: './src/app' },
            {
              target: './src/app',
              from: './src/domains/content/features/llms',
              except: ['./index.ts'],
            },
          ],
        },
      ],
      // support monorepos
      'import/no-extraneous-dependencies': [
        'error',
        {
          packageDir: ['./', '../../'],
          peerDependencies: true,
        },
      ],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          pathGroups: [
            {
              pattern: '**',
              group: 'internal',
            },
            {
              pattern: '..',
              group: 'parent',
              position: 'after',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'never',
        },
      ],
      // disable double quotes
      quotes: ['warn', 'single'],
      // use useIsomorphicLayoutEffect instead of useLayoutEffect
      // @see: https://medium.com/@alexandereardon/uselayouteffect-and-ssr-192986cdcf7a
      'no-restricted-imports': [
        'error',
        // Disabling using of useLayoutEffect from react
        {
          name: 'react',
          importNames: ['useLayoutEffect'],
          message: '`useLayoutEffect` causes a warning in SSR. Use `useIsomorphicLayoutEffect`',
        },
      ],
      // allow empty interfaces with single extends (e.g. interface Foo extends SpiritBar {})
      // interface which extends some other interface is not considered as meaningful interface
      // we need this for meeting our component API conventions
      // @see: https://typescript-eslint.io/rules/no-empty-interface/
      '@typescript-eslint/no-empty-interface': ['error', { allowSingleExtends: true }],
      'react/react-in-jsx-scope': 'off',
      /**
       * Prefer use of default function arguments instead of defaultProps.
       *
       * @see { @link https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/require-default-props.md }
       */
      'react/require-default-props': ['error', { functions: 'defaultArguments' }],
    },
  },
];
