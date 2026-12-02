import { FileHelper } from '@supernovaio/export-helpers';
import { type OutputTextFile } from '@supernovaio/sdk-exporters';
import { type OutputFile } from '../../core/types';
import { type Writer } from '../../writers/Writer';

export const writeToTextFile = (relativePath: string, fileName: string, content: string): OutputTextFile => {
  return FileHelper.createTextFile({
    relativePath,
    fileName,
    content,
  });
};

export const textFileWriter = (files: Iterable<OutputFile>): OutputTextFile[] =>
  Array.from(files, ({ path, fileName, content }) => writeToTextFile(path, fileName, content));

/**
 * The writer of the Supernova pipeline. It has no file system: Supernova writes the files it gets back from the
 * pipeline, so this collects them as the text files of its SDK.
 */
export const supernovaWriter: Writer<OutputTextFile[]> = { write: textFileWriter };
