import { mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { loadSpiritConfig } from '../load';
import { expectedRepositoryConfigPath } from '../paths';

describe('expectedRepositoryConfigPath', () => {
  it('should return the default JSON config path under the repository root', () => {
    expect(expectedRepositoryConfigPath('/repo')).toBe(path.join(path.resolve('/repo'), 'spirit.config.json'));
  });
});

describe('loadSpiritConfig', () => {
  let temporaryDirectory: string;

  beforeEach(async () => {
    temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), 'spirit-exporter-shared-'));
  });

  afterEach(async () => {
    await rm(temporaryDirectory, { recursive: true, force: true });
  });

  it('should return null when no config path or repository root is provided', async () => {
    await expect(loadSpiritConfig()).resolves.toBeNull();
  });

  it('should throw when required and no config path or repository root is provided', async () => {
    await expect(loadSpiritConfig(undefined, { required: true })).rejects.toThrow(
      /Unable to find a Spirit configuration file/,
    );
  });

  it('should load an explicit Spirit config path', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ tokens: { fontReplacements: [] } }));

    await expect(loadSpiritConfig(configPath)).resolves.toEqual({
      config: { tokens: { fontReplacements: [] } },
      filepath: configPath,
    });
  });

  it('should load from a repository root', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ assets: { fileKey: 'file', targets: [] } }));

    await expect(loadSpiritConfig(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual({
      config: { assets: { fileKey: 'file', targets: [] } },
      filepath: configPath,
    });
  });

  it('should prefer spirit.config.json over spirit.config.ts under a repository root', async () => {
    await writeFile(path.join(temporaryDirectory, 'spirit.config.json'), JSON.stringify({ from: 'json' }));
    await writeFile(path.join(temporaryDirectory, 'spirit.config.ts'), 'export default { from: "ts" };');

    await expect(loadSpiritConfig(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual({
      config: { from: 'json' },
      filepath: path.join(temporaryDirectory, 'spirit.config.json'),
    });
  });

  it('should reject a repository config path outside the supported filenames', async () => {
    await expect(
      loadSpiritConfig(path.join(temporaryDirectory, 'nested.json'), { repositoryRoot: temporaryDirectory }),
    ).rejects.toThrow(/must be one of/);
  });

  it('should throw when a required repository config is missing', async () => {
    await expect(loadSpiritConfig(undefined, { repositoryRoot: temporaryDirectory, required: true })).rejects.toThrow(
      /no supported Spirit configuration/,
    );
  });

  it('should return null when an optional repository config is missing', async () => {
    await expect(loadSpiritConfig(undefined, { repositoryRoot: temporaryDirectory })).resolves.toBeNull();
  });

  it('should throw when an explicit repository config path is missing', async () => {
    await expect(
      loadSpiritConfig(path.join(temporaryDirectory, 'spirit.config.json'), {
        repositoryRoot: temporaryDirectory,
        required: true,
      }),
    ).rejects.toThrow(/Unable to read Spirit config/);
  });

  it('should wrap parse errors when reading an invalid config file', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, '{');

    await expect(loadSpiritConfig(configPath)).rejects.toThrow(/Unable to read Spirit config/);
  });

  it('should refuse a symlinked repository config before reading it', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(path.join(temporaryDirectory, 'real-config.json'), 'not json');
    await symlink(path.join(temporaryDirectory, 'real-config.json'), configPath);

    await expect(
      loadSpiritConfig(configPath, { repositoryRoot: temporaryDirectory, rejectSymlinks: true }),
    ).rejects.toThrow(/must not be a symlink/);
  });
});
