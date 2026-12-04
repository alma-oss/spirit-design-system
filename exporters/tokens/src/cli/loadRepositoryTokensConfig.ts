import { loadSpiritConfig } from '@alma-oss/spirit-exporter-config';

import { parseTokenTargets, type TokenSource } from '../config/loadTokenSources';

export type RepositoryTokensConfig = {
  configPath: string;
  sources: TokenSource[];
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
    sources: parseTokenTargets(loaded.config, loaded.filepath),
  };
};
