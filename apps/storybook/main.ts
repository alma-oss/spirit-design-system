import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { type StorybookConfig } from '@storybook/react-vite';
import react from '@vitejs/plugin-react';
import { mergeConfig } from 'vite';
import { isStoryUi, storyUiHead, storyUiManagerEntry } from './storyUi';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

const isProd = process.env.NODE_ENV === 'production';
// Exclude Figma Code Connect stories from Chromatic snapshots only (set in storybook-deployment.yaml)
const isChromatic = process.env.CHROMATIC === 'true';

const config: StorybookConfig = {
  stories: [
    '../../packages/**/*.mdx',
    isChromatic
      ? '../../packages/**/!(*.figma).stories.@(ts|tsx)'
      : '../../packages/**/*.stories.@(ts|tsx)',
  ],

  // @see: https://storybook.js.org/docs/writing-stories/tags#custom-tags
  tags: {
    figma: {
      excludeFromSidebar: isProd,
      ...isProd && { defaultFilterSelection: 'exclude' as const },
    },
  },

  // Placeholder images used by demos and stories; apps/demo serves the same path from repo-root `static/`.
  staticDirs: [{ from: '../../static/assets/images', to: '/assets/images' }],

  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-mcp'],

  core: {
    disableTelemetry: true,
    crossOriginIsolated: false,
  },

  ...isStoryUi && {
    managerEntries: (entries: string[] = []) => [...entries, storyUiManagerEntry],
    managerHead: (head = '') => `${head}${storyUiHead()}`,
  },

  async viteFinal(viteConfig) {
    // Merge custom configuration into the default config
    return mergeConfig(viteConfig, {
      resolve: {
        conditions: ['development'],
        alias: {
          '@alma-oss/spirit-design-tokens': resolve(__dirname, '../../packages/design-tokens/src/js'),
        },
      },
      plugins: [
        react({
          jsxRuntime: 'automatic',
        }),
      ],
      css: {
        postcss: resolve(__dirname, 'config'),
        preprocessorOptions: {
          scss: {
            api: 'modern-compiler',
            loadPaths: [
              resolve(__dirname, '../../node_modules'),
              resolve(__dirname, '../../node_modules/@alma-oss/spirit-design-tokens/src/scss'),
            ],
          },
        },
      },
    });
  },

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  docs: {
    defaultName: 'Overview',
  },

  typescript: {
    reactDocgen: 'react-docgen',
  },
};

export default config;
