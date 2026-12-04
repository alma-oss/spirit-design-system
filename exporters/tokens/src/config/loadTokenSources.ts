import {
  loadSpiritConfig,
  parseTokenSources,
  type LoadSpiritConfigOptions,
  type TokenSource,
} from '@alma-oss/spirit-exporter-config';

export type { TokenSource };
export type LoadTokenSourcesOptions = LoadSpiritConfigOptions;

/**
 * Reads `tokens.targets` from the root Spirit config via the shared exporter config loader.
 * Missing config or missing key yields an empty list, so a repository without token targets syncs nothing.
 *
 * @param configPath - Optional path to a Spirit config file.
 * @param options - Optional `repositoryRoot`, matching the assets exporter loader.
 */
export const loadTokenSources = async (
  configPath?: string,
  options: LoadTokenSourcesOptions = {},
): Promise<TokenSource[]> => {
  const loaded = await loadSpiritConfig(configPath, options);

  if (!loaded) {
    return [];
  }

  return parseTokenSources(loaded.config, loaded.filepath);
};
