/**
 * Local Figma export: reads a Figma Config file with the Figma adapter and writes the generated files to
 * `.build-figma/`. The automation workflows use `src/bin/standalone.ts` instead. The Pulsar library entry
 * (`src/index.ts` → `generated/exporter.cjs`) still loads Supernova until that path is removed.
 *
 * With `--target <out>` the file key and the font family replacements come from the `tokens.targets` entry with that
 * output directory in the root Spirit config (`spirit.config.ts` and siblings). With a positional `<fileKey>` the
 * file is exported as is, without replacements.
 *
 * Usage (the token needs `file_content:read`, `file_variables:read` and `library_content:read`, and is read from the
 * shell or from `exporters/tokens/.env`):
 *
 *   yarn workspace @alma-oss/spirit-tokens-exporter export:figma --target <out>
 *   yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { FigmaAdapter } from '../adapters/figma';
import { loadTokenTarget } from '../config/loadTokenTargets';
import { generateOutputFilesByThemes } from '../generators/fileGenerator';

const { log: logInfo, warn: logWarning, error: logError } = console;

// Next to the exporter's `.build/`, whatever directory the script is run from
const OUTPUT_DIRECTORY = fileURLToPath(new URL('../../.build-figma', import.meta.url));
// Monorepo root (`exporters/tokens/src/bin` → four levels up), same role as assets `--repository-root`
const REPOSITORY_ROOT = fileURLToPath(new URL('../../../..', import.meta.url));

const main = async (): Promise<void> => {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    args: process.argv.slice(2),
    options: {
      target: { type: 'string' },
    },
  });
  const token = process.env.FIGMA_ACCESS_TOKEN;
  const target = values.target ? await loadTokenTarget(values.target, { repositoryRoot: REPOSITORY_ROOT }) : undefined;
  const [fileKey, brandId] = target ? [target.fileKey] : positionals;

  if (!token || !fileKey) {
    throw new Error('Usage: FIGMA_ACCESS_TOKEN=... export:figma --target <out> | <fileKey> [brandId]');
  }

  const warnings: string[] = [];
  const collection = await new FigmaAdapter({ token, onWarning: (message) => warnings.push(message) }).fetchTokens({
    source: { fileKey, brandId },
  });
  const files = generateOutputFilesByThemes(collection, { fontReplacements: target?.fontReplacements ?? [] });

  rmSync(OUTPUT_DIRECTORY, { recursive: true, force: true });
  files.forEach(({ path, fileName, content }) => {
    const filePath = join(OUTPUT_DIRECTORY, path, fileName);

    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, content);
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
