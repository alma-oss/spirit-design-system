import { dirname, resolve, join } from 'path';
import { fileURLToPath } from 'url';
import createMDX from '@next/mdx';
import type { NextConfig } from 'next';
import { DOCUMENTATION_MENU } from './src/domains/routing/documentationMenu';

const pathDir = dirname(fileURLToPath(import.meta.url));

// Turbopack requires JSON-serializable loader options, so plugins must be string references.
// @next/mdx/mdx-js-loader's importPlugin() resolves string names via dynamic import at runtime,
// before passing to unified — which is why unified's Pluggable type doesn't include strings.
type JsonValue = string | number | boolean | JsonValue[] | { [key: string]: JsonValue };
type StringPluginTuple = [pluginName: string, ...options: JsonValue[]];

const rehypePrettyCodeOptions = {
  theme: 'tokyo-night',
};

const mdxPluginOptions: { remarkPlugins: StringPluginTuple[]; rehypePlugins: StringPluginTuple[] } = {
  remarkPlugins: [['remark-gfm']],
  rehypePlugins: [
    [join(pathDir, 'src/domains/content/plugins/rehypeNormalizeHeadings.mjs')],
    ['rehype-pretty-code', rehypePrettyCodeOptions],
  ],
};

const documentedMarkdownTracing = [
  '../../docs/components/**/*.{md,yaml}',
  '../../docs/contribution/**/*.md',
  '../../docs/decisions/**/*.md',
  '../../docs/design/**/*.md',
  '../../docs/development/**/*.md',
  '../../docs/introduction/**/*.md',
  '../../docs/migrations/**/*.md',
  '../../docs/spirit.dsds.yaml',
  '../../packages/codemods/README.md',
  '../../packages/icons/src/svg/*.svg',
  '../../packages/web/CHANGELOG.md',
  '../../packages/web/src/scss/components/**/README.md',
  '../../packages/web/src/scss/helpers/**/preview.html',
  '../../packages/web-react/CHANGELOG.md',
  '../../packages/web-react/src/components/*/README.md',
  '../../packages/web-react/src/components/**/docs/*.json',
];

const nextConfig: NextConfig = {
  // Spirit keeps its own agent instructions in `AGENTS.md`, so `next dev` must not generate or update them.
  agentRules: false,
  // `tsconfig.json` maps workspace packages to their sources so type checking and linting do not need a build.
  // The production build type-checks against the built packages instead, see `tsconfig.prod.json`.
  typescript: {
    tsconfigPath: 'tsconfig.prod.json',
  },
  outputFileTracingRoot: join(__dirname, '../../'),
  // The sprite route and the Web Preview tab read packages/web files via runtime `fs` calls,
  // which output file tracing can't detect statically — include them explicitly so they ship
  // with the built app instead of 404ing/erroring in production.
  outputFileTracingIncludes: {
    // packages/web/public is a gitignored build artifact, not checked-in source — it only
    // exists here because Nx's default `build: { dependsOn: ['^build'] }` (nx.json) builds
    // @alma-oss/spirit-web (a docsite dependency) before docsite, populating it first.
    '/assets/icons/svg/sprite.svg': ['../../packages/web/public/icons/svg/sprite.svg'],
    '/assets/images/[name]': ['../../static/assets/images/*.svg'],
    '/components/**': [
      '../../docs/component-categories.yaml',
      // Component specs (with `docs/spirit.dsds.yaml`) list the components, their tabs, and the tab sources, and are
      // read at runtime.
      '../../docs/components/**/*.{md,yaml}',
      '../../docs/spirit.dsds.yaml',
      '../../packages/web/src/scss/components/**/README.md',
      '../../packages/web/src/scss/components/**/preview.html',
      '../../packages/web-react/src/components/**/README.md',
      '../../packages/web-react/src/components/**/preview/index.ts',
    ],
    '/components/[component]/web-preview': [
      '../../packages/web/src/scss/components/**/preview.html',
      // Path is hardcoded in compilePreview.ts as `PARTIALS_DIR` — update both if this moves.
      './src/domains/components/ui/partials/**/*',
    ],
    '/helpers/[helper]': ['../../packages/web/src/scss/helpers/**/preview.html'],
    '/*': [
      '../../docs/components/**/*.{md,yaml}',
      '../../docs/contribution/**/*.md',
      '../../docs/decisions/**/*.md',
      '../../docs/design/**/*.md',
      '../../docs/development/**/*.md',
      '../../docs/introduction/**/*.md',
      '../../docs/migrations/**/*.md',
      '../../docs/spirit.dsds.yaml',
      '../../packages/codemods/README.md',
      '../../packages/web/CHANGELOG.md',
      '../../packages/web-react/CHANGELOG.md',
      // Read at runtime, so they must ship with the built app: the specs give the component header its
      // description, and docs/playground.json feeds the playground.
      '../../packages/web-react/src/components/*/README.md',
      '../../packages/web-react/src/components/**/docs/*.json',
    ],
    '/md': documentedMarkdownTracing,
    '/md/**': documentedMarkdownTracing,
    '/llms.txt': documentedMarkdownTracing,
    '/llms-full.txt': documentedMarkdownTracing,
  },
  transpilePackages: ['@alma-oss/spirit-web-react'],
  serverExternalPackages: ['next-mdx-remote'],
  reactStrictMode: true,
  experimental: {
    // Next.js manages upgrade reminders separately from `agentRules`, so disable them to keep `AGENTS.md` managed by Spirit.
    agentUpgrade: false,
    globalNotFound: true,
  },
  sassOptions: {
    implementation: 'sass-embedded',
    quietDeps: true,
    loadPaths: [
      join(pathDir, '../../node_modules'),
      join(pathDir, '../../node_modules/@alma-oss/spirit-design-tokens/scss'),
    ],
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // @next/mdx only registers *.mdx in Turbopack rules; add *.md explicitly so
  // dynamic imports of README.md files from packages are handled by the same loader.
  turbopack: {
    rules: {
      '*.md': {
        loaders: [
          {
            loader: '@next/mdx/mdx-js-loader',
            options: {
              providerImportSource: 'next-mdx-import-source-file',
              ...mdxPluginOptions,
            },
          },
        ],
        as: '*.tsx',
      },
    },
  },
  webpack: (config) => {
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        '@local': resolve(__dirname, './src'),
      },
    };

    return config;
  },
  // Temporary: the docsite is not ready to be found through search engines yet. Remove this header and
  // `robots` in `src/app/layout.tsx` when it launches. Crawling must stay allowed (no `Disallow` in robots.txt),
  // otherwise crawlers never read `noindex`. The header also covers non-HTML routes (`/md`, `/llms.txt`).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  // Existing pages are static, so a query param cannot change their body.
  // beforeFiles runs before those pages and only when format=md is present.
  // Only documented sections are rewritten, so /md, /llms.txt, /_next, and /api stay untouched.
  async rewrites() {
    const markdownQuery = [{ type: 'query' as const, key: 'format', value: 'md' }];

    return {
      beforeFiles: DOCUMENTATION_MENU.flatMap(({ id }) => [
        {
          source: `/${id}`,
          has: markdownQuery,
          destination: `/md/${id}`,
        },
        {
          source: `/${id}/:path*`,
          has: markdownQuery,
          destination: `/md/${id}/:path*`,
        },
      ]),
    };
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  // @next/mdx accepts string plugin names at runtime via importPlugin() but its types require
  // unified's Pluggable (function references). Cast at the boundary to bridge this gap.
  options: mdxPluginOptions as unknown as NonNullable<Parameters<typeof createMDX>[0]>['options'],
});

export default withMDX(nextConfig);
