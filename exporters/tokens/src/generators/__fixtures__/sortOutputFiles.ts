import type { OutputFile } from '../../core/types';

/**
 * The order of the generated files carries no meaning, so tests compare them sorted.
 *
 * @param files
 */
export const sortOutputFiles = (files: Iterable<OutputFile>): OutputFile[] =>
  Array.from(files).sort((a, b) => `${a.path}${a.fileName}`.localeCompare(`${b.path}${b.fileName}`));
