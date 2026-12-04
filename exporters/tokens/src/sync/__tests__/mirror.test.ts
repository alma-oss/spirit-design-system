import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { mirrorFiles } from '../mirror';

describe('mirrorFiles', () => {
  let root: string;
  let out: string;

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-mirror-'));
    out = path.join(root, 'out');
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('should write the files inside the output directory', async () => {
    const changes = await mirrorFiles(out, new Map([['scss/@tokens.scss', 'a']]));

    expect(changes).toEqual([{ file: path.join(out, 'scss/@tokens.scss'), type: 'added' }]);
    await expect(readFile(path.join(out, 'scss/@tokens.scss'), 'utf8')).resolves.toBe('a');
  });

  it.each([['../escaped.scss'], ['../../escaped.scss'], ['themes/../../escaped.scss'], ['/tmp/escaped.scss'], ['.']])(
    'should refuse the path %s before writing anything',
    async (relative) => {
      await expect(
        mirrorFiles(
          out,
          new Map([
            ['valid.scss', 'a'],
            [relative, 'b'],
          ]),
        ),
      ).rejects.toThrow('Generated token path resolves outside the output directory.');

      expect(existsSync(path.join(out, 'valid.scss'))).toBe(false);
      expect(existsSync(path.join(root, 'escaped.scss'))).toBe(false);
    },
  );
});
