import { loadSpiritConfig } from '@alma-oss/spirit-exporter-shared/config';

import { parseTokenTargets, type TokenTarget } from '../config/loadTokenTargets';

export type RepositoryTokensConfig = {
  configPath: string;
  targets: TokenTarget[];
};

/**
 * Reads the tokens section of the root Spirit config of a repository checkout. A symlinked config is refused.
 *
 * @param configPath - Optional explicit config path inside the repository.
 * @param repositoryRoot - Root of the repository checkout.
 */
export const loadRepositoryTokensConfig = async (
  configPath: string | undefined,
  repositoryRoot: string,
): Promise<RepositoryTokensConfig> => {
  const loaded = await loadSpiritConfig(configPath, { repositoryRoot, required: true, rejectSymlinks: true });

  return {
    configPath: loaded.filepath,
    targets: parseTokenTargets(loaded.config, loaded.filepath),
  };
};
