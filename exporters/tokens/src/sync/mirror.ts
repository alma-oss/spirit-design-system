import { mkdir, readdir, readFile, rmdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { ConfigError } from '@alma-oss/spirit-exporter-shared/config';

export type MirrorChange = { file: string; type: 'added' | 'deleted' | 'updated' };

const listFiles = async (directory: string): Promise<{ directories: string[]; files: string[] }> => {
  const directories: string[] = [];
  const files: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isSymbolicLink()) {
      throw new ConfigError(`Output directory contains a symlink: ${entryPath}`);
    }

    if (entry.isDirectory()) {
      const nested = await listFiles(entryPath);

      directories.push(entryPath, ...nested.directories);
      files.push(...nested.files);
    } else if (entry.isFile()) {
      files.push(entryPath);
    } else {
      throw new ConfigError(`Output directory contains an unsupported entry: ${entryPath}`);
    }
  }

  return { directories, files };
};

const readIfExists = async (filePath: string): Promise<string | undefined> => {
  try {
    return await readFile(filePath, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return undefined;
    }

    throw error;
  }
};

/**
 * Makes `out` contain exactly the given files: writes the new and changed ones, and deletes every other file and the
 * directories left empty. The directory belongs to the exporter, like the output directory of the assets exporter.
 *
 * @param out - Absolute output directory.
 * @param files - Contents by path relative to `out`.
 * @returns The changes, sorted by path.
 */
export const mirrorFiles = async (out: string, files: Map<string, string>): Promise<MirrorChange[]> => {
  // Figma mode names become path segments unchanged, so check every path before the first filesystem change.
  for (const relative of files.keys()) {
    const fromOutput = path.relative(out, path.resolve(out, relative));

    if (
      path.isAbsolute(relative) ||
      fromOutput === '' ||
      fromOutput === '..' ||
      fromOutput.startsWith(`..${path.sep}`) ||
      path.isAbsolute(fromOutput)
    ) {
      throw new ConfigError('Generated token path resolves outside the output directory.');
    }
  }

  const changes: MirrorChange[] = [];

  await mkdir(out, { recursive: true });
  const existing = await listFiles(out);
  const expected = new Set([...files.keys()].map((relative) => path.join(out, relative)));

  // Prune before writing: on a case-insensitive filesystem a case-only rename (`Light` → `light`) addresses the same
  // file, so pruning the old spelling after the write would delete the new file.
  for (const file of existing.files.filter((candidate) => !expected.has(candidate))) {
    await unlink(file);
    changes.push({ file, type: 'deleted' });
  }

  const expectedDirectories = new Set([...expected].map((file) => path.dirname(file)));
  const emptied = existing.directories
    .filter(
      (directory) =>
        ![...expectedDirectories].some((kept) => kept === directory || kept.startsWith(`${directory}${path.sep}`)),
    )
    .sort((first, second) => second.length - first.length);

  for (const directory of emptied) {
    await rmdir(directory);
  }

  for (const [relative, content] of files) {
    const target = path.join(out, relative);
    const current = await readIfExists(target);

    if (current !== content) {
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
      changes.push({ file: target, type: current === undefined ? 'added' : 'updated' });
    }
  }

  return changes.sort((first, second) => first.file.localeCompare(second.file));
};
