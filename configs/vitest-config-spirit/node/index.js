import { defineConfig } from 'vitest/config';

/**
 * Shared Vitest configuration for Node packages.
 * Counterpart of `jest-config-spirit/node`.
 *
 * Usage in a package `vitest.config.ts`:
 *
 *   import { mergeConfig } from 'vitest/config';
 *   import { config } from 'vitest-config-spirit';
 *   export default mergeConfig(config, {});
 */
export const config = defineConfig({
  test: {
    // `forks` applies env vars (e.g. TZ) before Node starts and is the most predictable pool.
    pool: 'forks',
    // Keep Jest-like globals (describe/it/expect) so tests need no explicit imports.
    globals: true,
    include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}'],
    exclude: ['**/dist/**', '**/node_modules/**', '**/__tests__/**/*DataProvider.ts'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './.coverage',
      include: ['src/**/*.{js,jsx,ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/index.ts',
        '**/__fixtures__/**',
        '**/__testfixtures__/**',
        '**/*.stories.*',
        '**/*.figma.*',
        '**/stories/**',
        '**/figma/**',
        '**/demo/**',
        '**/bin/**',
      ],
      // `projectRoot` keeps lcov `SF:` paths repo-root-relative, as in jest-config-spirit (Coveralls `base-path: packages`).
      reporter: ['text', 'text-summary', ['lcov', { projectRoot: `${import.meta.dirname}/../../..` }]],
    },
  },
});
