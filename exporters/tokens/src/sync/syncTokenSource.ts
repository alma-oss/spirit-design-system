import path from 'node:path';

import { assertContainedInRoot, assertNoSymlinkComponents } from '@alma-oss/spirit-exporter-github';

import type { TokenSource } from '../config/loadTokenSources';
import type { FontReplacement, TokenCollection } from '../core/types';
import { generateOutputFilesByThemes } from '../generators/fileGenerator';
import { mirrorFiles, type MirrorChange } from './mirror';

export type SyncTokenSourceOptions = {
  source: TokenSource;
  /** Root of the repository the files are written into. */
  repositoryRoot: string;
  /** Used when the source has no `fontReplacements` of its own. */
  fontReplacements?: FontReplacement[];
  /** Reads the tokens of the source, usually `FigmaAdapter#fetchTokens`. */
  fetchTokens: (source: { fileKey: string; brandId?: string }) => Promise<TokenCollection>;
};

export type SyncTokenSourceResult = {
  /** Changed files, relative to the repository root and sorted. */
  changes: Array<{ file: string; type: MirrorChange['type'] }>;
  /** Number of generated files. */
  generated: number;
  collection: TokenCollection;
};

/**
 * Generates the token files of one source and mirrors them into `source.out` inside the repository: the directory ends
 * up with exactly the generated files.
 *
 * @param options - The source, the repository to write into, and how to fetch the tokens.
 * @param options.source
 * @param options.repositoryRoot
 * @param options.fontReplacements
 * @param options.fetchTokens
 */
export const syncTokenSource = async ({
  source,
  repositoryRoot,
  fontReplacements = [],
  fetchTokens,
}: SyncTokenSourceOptions): Promise<SyncTokenSourceResult> => {
  const root = path.resolve(repositoryRoot);
  const outputDirectory = path.resolve(root, source.out);

  assertContainedInRoot(outputDirectory, root, 'Token source "out"');
  await assertNoSymlinkComponents(root, outputDirectory);

  const collection = await fetchTokens({ fileKey: source.fileKey });
  const files = generateOutputFilesByThemes(collection, {
    fontReplacements: source.fontReplacements ?? fontReplacements,
  });
  const contents = new Map(
    files.map(({ path: directory, fileName, content }) => [path.join(directory, fileName), content]),
  );
  const changes = await mirrorFiles(outputDirectory, contents);

  return {
    changes: changes.map(({ file, type }) => ({ file: path.relative(root, file).split(path.sep).join('/'), type })),
    generated: contents.size,
    collection,
  };
};
