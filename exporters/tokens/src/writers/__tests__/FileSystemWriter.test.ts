import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { OutputFile } from '../../core/types';
import { createFileSystemWriter } from '../FileSystemWriter';

describe('createFileSystemWriter', () => {
  let directory: string;

  beforeEach(() => {
    directory = mkdtempSync(join(tmpdir(), 'tokens-writer-'));
  });

  afterEach(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it('should write the files to their paths and create the directories', () => {
    const files: OutputFile[] = [
      { path: './scss/global-tokens/', fileName: '_other.scss', content: '$a: 1;\n' },
      { path: './js/', fileName: 'index.ts', content: "export * from './x';\n" },
    ];

    expect(createFileSystemWriter(directory).write(files)).toBe(2);
    expect(readFileSync(join(directory, 'scss/global-tokens/_other.scss'), 'utf-8')).toBe('$a: 1;\n');
    expect(readFileSync(join(directory, 'js/index.ts'), 'utf-8')).toBe("export * from './x';\n");
  });

  it('should write nothing for no files', () => {
    expect(createFileSystemWriter(directory).write([])).toBe(0);
  });

  it('should write each file as soon as it is generated', () => {
    const seenBeforeNext: boolean[] = [];

    function* generate(): Generator<OutputFile> {
      yield { path: './a/', fileName: 'first.txt', content: '1' };
      seenBeforeNext.push(existsSync(join(directory, 'a/first.txt')));
      yield { path: './a/', fileName: 'second.txt', content: '2' };
    }

    createFileSystemWriter(directory).write(generate());

    expect(seenBeforeNext).toStrictEqual([true]);
  });
});
