import type { OutputFile } from '../core/types';

/**
 * The last stage of the pipeline: takes the generated files and puts them where they belong. It reads the files one
 * at a time, so a writer of a lazy source (see `generateTokens`) works with a file as soon as it is generated.
 *
 * @template Result - What the writer hands back, e.g. the number of the written files
 */
export interface Writer<Result = void> {
  write(files: Iterable<OutputFile>): Result;
}
