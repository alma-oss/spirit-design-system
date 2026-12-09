import { lstat, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { expectedRepositoryConfigPath } from '@alma-oss/spirit-exporter-shared/config';
import { loadConfig, resolveConfig } from '../../config';
import { confineConfig } from '../load';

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

  it.each([
    [
      'spirit.config.ts',
      "export default { assets: { fileKey: 'figma-file', targets: [{ brand: 'Spirit', out: 'svg', assets: ['icons'] }] } };",
    ],
  ])('loads static %s from the repository root', async (configFile, source) => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-root-static-'));

    try {
      await writeFile(path.join(repositoryRoot, configFile), source);

      const config = await loadConfig(undefined, { repositoryRoot });

      expect(config.configPath).toBe(path.join(repositoryRoot, configFile));
      expect(config.fileKey).toBe('figma-file');
      expect(config.targets[0].out).toBe(path.join(repositoryRoot, 'svg'));
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('prefers spirit.config.json when more than one supported root config exists', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-root-priority-'));

    try {
      await writeFile(
        path.join(repositoryRoot, 'spirit.config.json'),
        '{"assets":{"fileKey":"json-file","targets":[{"brand":"Spirit","out":"json-svg","assets":["icons"]}]}}',
      );
      await writeFile(
        path.join(repositoryRoot, 'spirit.config.ts'),
        "export default { assets: { fileKey: 'ts-file', targets: [{ brand: 'Spirit', out: 'ts-svg', assets: ['icons'] }] } };",
      );

      const config = await loadConfig(undefined, { repositoryRoot });

      expect(config.fileKey).toBe('json-file');
      expect(config.configPath).toBe(path.join(repositoryRoot, 'spirit.config.json'));
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('rejects a config path that is not the repository root file', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-wrong-path-'));

    try {
      await expect(loadConfig(path.join(repositoryRoot, 'nested.json'), { repositoryRoot })).rejects.toThrow(/must be/);
      await expect(loadConfig(path.join(repositoryRoot, 'spirit.config.ts'), { repositoryRoot })).rejects.toThrow(
        /Unable to read Spirit config/,
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('rejects missing, invalid, and symlink configs', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-invalid-root-'));

    try {
      await expect(loadConfig(undefined, { repositoryRoot })).rejects.toThrow(/Unable to read Spirit config/);

      const configPath = path.join(repositoryRoot, 'spirit.config.json');
      await writeFile(configPath, '{');

      await expect(loadConfig(configPath, { repositoryRoot })).rejects.toThrow(/Unable to read Spirit config/);

      await rm(configPath);
      await writeFile(path.join(repositoryRoot, 'real-config.json'), '{}');
      await symlink(path.join(repositoryRoot, 'real-config.json'), configPath);

      await expect(loadConfig(configPath, { repositoryRoot })).rejects.toThrow(/must not be a symlink/);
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

  it('does not treat ordinary files as symlinks', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-lstat-'));
    const configPath = path.join(repositoryRoot, 'spirit.config.json');

    try {
      await writeFile(
        configPath,
        '{"assets":{"fileKey":"figma-file","targets":[{"brand":"Spirit","out":"src/svg","assets":["icons"]}]}}',
      );

      expect((await lstat(configPath)).isSymbolicLink()).toBe(false);

      const config = await loadConfig(configPath, { repositoryRoot });

      expect(config.targets[0].out).toBe(path.join(repositoryRoot, 'src/svg'));
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });
});
