import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { loadTokenTarget } from '../loadTokenTargets';

describe('loadTokenTarget', () => {
  let temporaryDirectory: string;
  let configPath: string;

  beforeEach(async () => {
    temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-target-'));
    configPath = path.join(temporaryDirectory, 'spirit.config.json');
  });

  afterEach(async () => {
    await rm(temporaryDirectory, { recursive: true, force: true });
  });

  it('should return the target with the requested output directory and its font replacements', async () => {
    const fontReplacements = [{ search: 'Inter', replace: 'General Sans' }];

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [
            { fileKey: 'file-a', brand: 'Spirit', out: 'tokens', font: { replacements: fontReplacements } },
            {
              fileKey: 'file-a',
              brand: 'Other',
              out: 'other',
              font: { replacements: [{ search: 'A', replace: 'B' }] },
            },
          ],
        },
      }),
    );

    await expect(loadTokenTarget('tokens', { configPath })).resolves.toEqual({
      fileKey: 'file-a',
      brand: 'Spirit',
      out: 'tokens',
      fontReplacements,
    });
    await expect(loadTokenTarget('other', { configPath })).resolves.toMatchObject({
      brand: 'Other',
      fontReplacements: [{ search: 'A', replace: 'B' }],
    });
  });

  it('should read the Spirit config from a repository root', async () => {
    await writeFile(
      configPath,
      JSON.stringify({ tokens: { targets: [{ fileKey: 'file-a', brand: 'Spirit', out: 'tokens' }] } }),
    );

    await expect(loadTokenTarget('tokens', { repositoryRoot: temporaryDirectory })).resolves.toMatchObject({
      fileKey: 'file-a',
    });
  });

  it('should throw when no target has the requested output directory', async () => {
    await writeFile(
      configPath,
      JSON.stringify({ tokens: { targets: [{ fileKey: 'file-a', brand: 'Spirit', out: 'tokens' }] } }),
    );

    await expect(loadTokenTarget('missing', { configPath })).rejects.toThrow(
      /no "tokens.targets" entry has out "missing"/,
    );
  });

  it('should throw when no Spirit config is found', async () => {
    await expect(loadTokenTarget('tokens', { repositoryRoot: temporaryDirectory })).rejects.toThrow(
      /No Spirit config found/,
    );
  });
});
