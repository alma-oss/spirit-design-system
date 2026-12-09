import path from 'node:path';

import { expectedRepositoryConfigPaths, loadSpiritConfig } from '@alma-oss/spirit-exporter-shared/config';
import { assertContainedInRoot, assertNoSymlinkComponents } from '@alma-oss/spirit-exporter-shared/github';

import { resolveConfig } from '../config/resolve';
import { ConfigError } from '../errors';
import type { ResolvedAssetsConfig } from '../types';

export const confineConfig = (config: ResolvedAssetsConfig, repositoryRoot: string): ResolvedAssetsConfig => {
  const resolvedRoot = path.resolve(repositoryRoot);
  const resolvedConfigPath = path.resolve(config.configPath);

  assertContainedInRoot(resolvedConfigPath, resolvedRoot, 'Assets config');

  const allowedConfigPaths = expectedRepositoryConfigPaths(resolvedRoot);

  if (!allowedConfigPaths.includes(resolvedConfigPath)) {
    throw new ConfigError(`Repository assets config must be one of: ${allowedConfigPaths.join(', ')}.`);
  }

  config.targets.forEach((target) => {
    assertContainedInRoot(target.out, resolvedRoot, 'Config target "out"');
  });

  return {
    ...config,
    repositoryRoot: resolvedRoot,
  };
};

export const loadRepositoryConfig = async (
  configPath: string | undefined,
  repositoryRoot: string,
): Promise<ResolvedAssetsConfig> => {
  const loaded = await loadSpiritConfig(configPath, {
    repositoryRoot,
    required: true,
    rejectSymlinks: true,
  });

  const config = confineConfig(resolveConfig(loaded.config, loaded.filepath), repositoryRoot);

  for (const target of config.targets) {
    await assertNoSymlinkComponents(repositoryRoot, target.out);
  }

  return config;
};
