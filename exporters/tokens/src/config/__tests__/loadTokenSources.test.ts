import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { loadTokenSources } from '../loadTokenSources';

describe('loadTokenSources', () => {
  let temporaryDirectory: string;
  let configPath: string;

  const load = async (tokens: unknown) => {
    await writeFile(configPath, JSON.stringify({ tokens }));

    return loadTokenSources(configPath);
  };

  beforeEach(async () => {
    temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-sources-'));
    configPath = path.join(temporaryDirectory, 'spirit.config.json');
  });

  afterEach(async () => {
    await rm(temporaryDirectory, { recursive: true, force: true });
  });

  it('should return an empty list when no Spirit config is found', async () => {
    await expect(loadTokenSources(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual([]);
  });

  it('should return an empty list without tokens or targets', async () => {
    await expect(load(undefined)).resolves.toEqual([]);
    await expect(load({ fontReplacements: [] })).resolves.toEqual([]);
  });

  it('should read targets with all optional fields', async () => {
    const source = {
      fileKey: 'abc_123-X',
      brand: 'Product',
      out: 'src/tokens',
      fontReplacements: [{ search: 'Inter', replace: 'General Sans' }],
      branch: 'chore/tokens-{slug}',
      commitMessage: 'chore(tokens): sync {brand} tokens',
      pullRequestTitle: 'Chore(tokens): Sync {brand} tokens',
    };

    await expect(load({ targets: [source] })).resolves.toEqual([source]);
  });

  it('should read the config from a repository root', async () => {
    await writeFile(
      configPath,
      JSON.stringify({ tokens: { targets: [{ fileKey: 'key', brand: 'Spirit', out: 'tokens' }] } }),
    );

    await expect(loadTokenSources(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual([
      { fileKey: 'key', brand: 'Spirit', out: 'tokens' },
    ]);
  });

  it.each([
    ['tokens is not an object', [], '"tokens" must be an object'],
    ['targets is not an array', { targets: {} }, '"tokens.targets" must be an array'],
    ['a target is not an object', { targets: ['x'] }, '"tokens.targets[0]" must be an object'],
    ['fileKey is missing', { targets: [{ brand: 'B', out: 'o' }] }, '"tokens.targets[0].fileKey" must be a non-empty'],
    [
      'fileKey is invalid',
      { targets: [{ fileKey: 'a b', brand: 'B', out: 'o' }] },
      '"tokens.targets[0].fileKey" must be a valid Figma file key',
    ],
    [
      'brand is empty',
      { targets: [{ fileKey: 'k', brand: ' ', out: 'o' }] },
      '"tokens.targets[0].brand" must be a non',
    ],
    [
      'out is absolute',
      { targets: [{ fileKey: 'k', brand: 'B', out: '/abs' }] },
      '"tokens.targets[0].out" must be a relative path',
    ],
    [
      'out contains ..',
      { targets: [{ fileKey: 'k', brand: 'B', out: '../x' }] },
      '"tokens.targets[0].out" must not contain',
    ],
    [
      'out contains a Windows drive',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'C:/x' }] },
      '"tokens.targets[0].out" must contain only safe characters',
    ],
    [
      'a template has an unknown placeholder',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'o', branch: 'x-{nope}' }] },
      'unknown placeholder {nope}',
    ],
    [
      'fontReplacements is invalid',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'o', fontReplacements: [{ search: '(', replace: 'x' }] }] },
      'tokens.targets[0].fontReplacements[0].search" is not a valid regular expression',
    ],
    [
      'a target is duplicated',
      {
        targets: [
          { fileKey: 'k', brand: 'B', out: 'o' },
          { fileKey: 'k', brand: 'B', out: 'o' },
        ],
      },
      'duplicates an earlier target',
    ],
  ])('should reject a config when %s', async (_name, tokens, message) => {
    await expect(load(tokens)).rejects.toThrow(message);
  });

  it('should allow the same file key for different brands', async () => {
    await expect(
      load({
        targets: [
          { fileKey: 'k', brand: 'A', out: 'a' },
          { fileKey: 'k', brand: 'B', out: 'b' },
        ],
      }),
    ).resolves.toHaveLength(2);
  });
});
