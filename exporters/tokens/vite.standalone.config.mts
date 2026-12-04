import { resolve } from 'node:path';

import { defineConfig } from 'vite';

/**
 * Bundles the tokens sync and deliver CLI into one file that runs on plain Node without the monorepo's `node_modules`.
 */
export default defineConfig({
  ssr: {
    noExternal: true,
    target: 'node',
  },
  build: {
    emptyOutDir: true,
    minify: false,
    outDir: 'dist',
    sourcemap: false,
    ssr: true,
    target: 'node22',
    rollupOptions: {
      input: resolve(import.meta.dirname, 'src/bin/standalone.ts'),
      output: {
        entryFileNames: 'standalone.mjs',
        format: 'es',
        inlineDynamicImports: true,
      },
    },
  },
});
