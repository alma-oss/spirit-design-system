/**
 * Reads a Figma Config file with the Figma adapter and writes the generated files to `.build-figma/`, the way the
 * Supernova run fills `.build/`. Not a part of the exporter bundle.
 *
 * Font family replacement is not applied: it still comes from the Supernova pipeline fields
 * (`searchFont1..5` / `replaceFont1..5`), see DS-2877.
 *
 * Usage (the token needs `file_content:read`, `file_variables:read` and `library_content:read`, and is read from the
 * shell or from `exporters/tokens/.env`):
 *
 *   yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]
 */
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FigmaAdapter } from '../adapters/figma';
import { generateTokens } from '../generators/generateTokens';
import { createFileSystemWriter } from '../writers/FileSystemWriter';

const { log: logInfo, warn: logWarning, error: logError } = console;

// Next to the exporter's `.build/`, whatever directory the script is run from
const OUTPUT_DIRECTORY = fileURLToPath(new URL('../../.build-figma', import.meta.url));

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

  rmSync(OUTPUT_DIRECTORY, { recursive: true, force: true });
  // The files are written one by one as they are generated
  const fileCount = createFileSystemWriter(OUTPUT_DIRECTORY).write(generateTokens(collection));

  logInfo(
    `${fileCount} files in ${OUTPUT_DIRECTORY}: ${collection.tokens.length} tokens, ` +
      `${collection.themedTokens.length} themes, ${collection.devices.length} devices.`,
  );
  warnings.forEach((warning) => logWarning(`warning: ${warning}`));
};

main().catch((reason: unknown) => {
  logError(reason instanceof Error ? reason.message : reason);
  process.exit(1);
});
