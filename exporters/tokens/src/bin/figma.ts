/**
 * Default library entry loaded by `src/index.ts` (and therefore `generated/exporter.cjs`): reads a Figma Config file
 * with the Figma adapter and writes the generated files to `.build-figma/`. The automation workflows use
 * `src/bin/standalone.ts` instead.
 *
 * Font family replacements come from the matching `tokens.targets` entry in the root Spirit config
 * (`spirit.config.ts` and siblings).
 *
 * Usage (the token needs `file_content:read`, `file_variables:read` and `library_content:read`, and is read from the
 * shell or from `exporters/tokens/.env`):
 *
 *   yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FigmaAdapter } from '../adapters/figma';
import { loadFontReplacements } from '../config/loadFontReplacements';
import { generateOutputFilesByThemes } from '../generators/fileGenerator';

const { log: logInfo, warn: logWarning, error: logError } = console;

// Next to the exporter's `.build/`, whatever directory the script is run from
const OUTPUT_DIRECTORY = fileURLToPath(new URL('../../.build-figma', import.meta.url));
// Monorepo root (`exporters/tokens/src/bin` → four levels up), same role as assets `--repository-root`
const REPOSITORY_ROOT = fileURLToPath(new URL('../../../..', import.meta.url));

const main = async (): Promise<void> => {
  const [fileKey, brandId] = process.argv.slice(2);
  const token = process.env.FIGMA_ACCESS_TOKEN;

  if (!token || !fileKey) {
    throw new Error('Usage: FIGMA_ACCESS_TOKEN=... export:figma <fileKey> [brandId]');
  }

  const warnings: string[] = [];
  const collection = await new FigmaAdapter({ token, onWarning: (message) => warnings.push(message) }).fetchTokens({
    source: { fileKey, brandId },
  });
  const fontReplacements = await loadFontReplacements(undefined, { repositoryRoot: REPOSITORY_ROOT, fileKey });
  const files = generateOutputFilesByThemes(collection, { fontReplacements });

  rmSync(OUTPUT_DIRECTORY, { recursive: true, force: true });
  files.forEach(({ path, fileName, content }) => {
    const target = join(OUTPUT_DIRECTORY, path, fileName);

    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  });

  logInfo(
    `${files.length} files in ${OUTPUT_DIRECTORY}: ${collection.tokens.length} tokens, ` +
      `${collection.themedTokens.length} themes, ${collection.devices.length} devices.`,
  );
  warnings.forEach((warning) => logWarning(`warning: ${warning}`));
};

main().catch((reason: unknown) => {
  logError(reason instanceof Error ? reason.message : reason);
  process.exit(1);
});
