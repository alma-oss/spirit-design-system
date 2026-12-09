import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import type { TokenCollection } from '../../core/types';
import { generateOutputFilesByThemes } from '../../generators/fileGenerator';
import { syncTokenSource } from '../syncTokenSource';

jest.mock('../../generators/fileGenerator', () => {
  const actual = jest.requireActual('../../generators/fileGenerator');

  return { ...actual, generateOutputFilesByThemes: jest.fn(actual.generateOutputFilesByThemes) };
});

const collection = {
  tokens: [],
  themedTokens: [],
  deviceTokens: [],
  groups: [],
  themes: [],
  devices: [],
  metadata: {},
} as unknown as TokenCollection;

describe('syncTokenSource', () => {
  let root: string;
  const fetchTokens = jest.fn().mockResolvedValue(collection);
  const source = { fileKey: 'key', brand: 'Spirit', out: 'tokens/out' };

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-sync-'));
    fetchTokens.mockClear();
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('should fetch the source file and mirror the generated files into out', async () => {
    const first = await syncTokenSource({ source, repositoryRoot: root, fetchTokens });

    expect(fetchTokens).toHaveBeenCalledWith({ fileKey: 'key' });
    expect(first.generated).toBeGreaterThan(0);
    expect(first.changes).toHaveLength(first.generated);

    first.changes.forEach(({ file, type }) => {
      expect(file.startsWith('tokens/out/')).toBe(true);
      expect(type).toBe('added');
    });

    await expect(readFile(path.join(root, first.changes[0].file), 'utf8')).resolves.toBeDefined();

    const second = await syncTokenSource({ source, repositoryRoot: root, fetchTokens });

    expect(second.changes).toEqual([]);
  });

  it('should update changed files and delete files that are no longer generated', async () => {
    const { changes } = await syncTokenSource({ source, repositoryRoot: root, fetchTokens });
    const [changedFile] = changes.map(({ file }) => file);

    await writeFile(path.join(root, changedFile), 'stale');
    await mkdir(path.join(root, 'tokens/out/stale-directory/nested'), { recursive: true });
    await writeFile(path.join(root, 'tokens/out/stale-directory/nested/old.scss'), 'old');
    await writeFile(path.join(root, 'tokens/out/old.scss'), 'old');

    const { changes: resynced } = await syncTokenSource({ source, repositoryRoot: root, fetchTokens });

    expect(resynced).toEqual(
      expect.arrayContaining([
        { file: changedFile, type: 'updated' },
        { file: 'tokens/out/old.scss', type: 'deleted' },
        { file: 'tokens/out/stale-directory/nested/old.scss', type: 'deleted' },
      ]),
    );
    await expect(readFile(path.join(root, 'tokens/out/old.scss'), 'utf8')).rejects.toThrow();
    await expect(readFile(path.join(root, 'tokens/out/stale-directory'), 'utf8')).rejects.toThrow();
  });

  it('should refuse a Git metadata directory as out before fetching or writing', async () => {
    await mkdir(path.join(root, '.git'), { recursive: true });
    await writeFile(path.join(root, '.git/HEAD'), 'ref: refs/heads/main');

    await expect(
      syncTokenSource({ source: { ...source, out: '.GIT' }, repositoryRoot: root, fetchTokens }),
    ).rejects.toThrow('Git metadata');
    expect(fetchTokens).not.toHaveBeenCalled();
    await expect(readFile(path.join(root, '.git/HEAD'), 'utf8')).resolves.toBe('ref: refs/heads/main');
  });

  it('should apply the font replacements of the source', async () => {
    await syncTokenSource({
      source: { ...source, fontReplacements: [{ search: 'a', replace: 'b' }] },
      repositoryRoot: root,
      fetchTokens,
    });

    expect(generateOutputFilesByThemes).toHaveBeenCalledWith(collection, {
      fontReplacements: [{ search: 'a', replace: 'b' }],
    });
  });

  it('should refuse to write outside of the repository', async () => {
    await expect(
      syncTokenSource({ source: { ...source, out: '../escape' }, repositoryRoot: root, fetchTokens }),
    ).rejects.toThrow('resolves outside the repository');
    expect(fetchTokens).not.toHaveBeenCalled();
  });

  it('should refuse an output directory behind a symlink', async () => {
    await mkdir(path.join(root, 'real'));
    await symlink(path.join(root, 'real'), path.join(root, 'link'));

    await expect(
      syncTokenSource({ source: { ...source, out: 'link/out' }, repositoryRoot: root, fetchTokens }),
    ).rejects.toThrow('symlink');
  });

  it('should refuse an output directory containing a symlink', async () => {
    await mkdir(path.join(root, 'tokens/out'), { recursive: true });
    await symlink(root, path.join(root, 'tokens/out/link'));

    await expect(syncTokenSource({ source, repositoryRoot: root, fetchTokens })).rejects.toThrow('symlink');
  });
});
