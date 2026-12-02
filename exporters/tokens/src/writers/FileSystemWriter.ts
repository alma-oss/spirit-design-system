import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { Writer } from './Writer';

/**
 * Writes the files to a directory of the file system, with the directories of the files created as needed. Not a part
 * of the exporter bundle: the Supernova pipeline has no file system and returns the files instead.
 *
 * @param directory - Directory the paths of the files are relative to
 * @returns A writer that hands back the number of the written files
 */
export const createFileSystemWriter = (directory: string): Writer<number> => ({
  write: (files) => {
    let count = 0;

    for (const { path, fileName, content } of files) {
      const target = join(directory, path, fileName);

      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
      count += 1;
    }

    return count;
  },
});
