import { mergeConfig } from 'vitest/config';
import { config as nodeConfig } from '../node/index.js';

/**
 * Shared Vitest configuration for DOM packages.
 * @todo Port `setupAfterEnv` (jest-dom, ResizeObserver polyfill, a11y matchers) when the first DOM package is migrated.
 */
export const config = mergeConfig(nodeConfig, {
  test: {
    environment: 'jsdom',
  },
});
