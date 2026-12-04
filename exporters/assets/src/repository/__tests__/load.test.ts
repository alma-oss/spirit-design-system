import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { loadConfig, resolveConfig } from '../../config';
import { confineConfig } from '../load';
import { expectedRepositoryConfigPath } from '../paths';

describe('repository-owned assets config', () => {
  it('loads JSON from the repository root and resolves nested output paths', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-root-'));

    try {
      await writeFile(
        path.join(repositoryRoot, 'spirit.config.json'),
        '{"assets":{"fileKey":"figma-file","targets":[{"brand":"Spirit","out":"packages/icons/src/svg","assets":["icons"]}]}}',
      );

      const config = await loadConfig(undefined, { repositoryRoot });

      expect(config.configPath).toBe(path.join(repositoryRoot, 'spirit.config.json'));
      expect(config.fileKey).toBe('figma-file');
      expect(config.repositoryRoot).toBe(path.resolve(repositoryRoot));
      expect(config.targets[0].out).toBe(path.join(repositoryRoot, 'packages/icons/src/svg'));
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('rejects output paths whose existing components are symlinks', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-symlink-out-'));

    try {
      const outside = path.join(repositoryRoot, 'outside');
      const linked = path.join(repositoryRoot, 'packages');
      await mkdir(outside);
      await symlink(outside, linked);
      await writeFile(
        path.join(repositoryRoot, 'spirit.config.json'),
        '{"assets":{"fileKey":"figma-file","targets":[{"brand":"Spirit","out":"packages/icons/src/svg","assets":["icons"]}]}}',
      );

      await expect(loadConfig(undefined, { repositoryRoot })).rejects.toThrow(/symlink/);
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('rejects configs that resolve outside the repository root', () => {
    expect(() =>
      confineConfig(
        resolveConfig(
          { assets: { fileKey: 'file', targets: [{ brand: 'Spirit', out: 'src/svg', assets: ['icons'] }] } },
          '/other/spirit.config.json',
        ),
        '/repo',
      ),
    ).toThrow(/outside the repository/);
  });

  it('reports the expected repository config path', () => {
    expect(expectedRepositoryConfigPath('/repo')).toBe(path.join(path.resolve('/repo'), 'spirit.config.json'));
  });
});
