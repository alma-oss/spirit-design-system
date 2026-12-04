import { lstat, readFile } from 'node:fs/promises';
import path from 'node:path';

import { ConfigError } from './errors';
import { parseSpiritConfigSource } from './parse';
import { expectedRepositoryConfigPaths } from './paths';

export type LoadedSpiritConfig = {
  config: unknown;
  filepath: string;
};

export type LoadSpiritConfigOptions = {
  /**
   * When set, only the supported Spirit config filenames under this repository root are tried
   * (same contract as the assets exporter's `loadConfig(..., { repositoryRoot })`).
   */
  repositoryRoot?: string;
  /**
   * When true, throw if no config file is found. When false, return `null`.
   */
  required?: boolean;
  /**
   * When true, a config file that is a symlink is refused before it is read. Only applies together with `repositoryRoot`.
   */
  rejectSymlinks?: boolean;
};

type LoadSpiritConfigOptionsRequired = LoadSpiritConfigOptions & { required: true };

const readParsedConfig = async (resolvedConfigPath: string): Promise<LoadedSpiritConfig> => {
  try {
    const config = parseSpiritConfigSource(resolvedConfigPath, await readFile(resolvedConfigPath, 'utf8'));

    return { config, filepath: resolvedConfigPath };
  } catch (error) {
    throw new ConfigError(`Unable to read Spirit config at ${resolvedConfigPath}: ${String(error)}`, {
      cause: error,
    });
  }
};

/**
 * Loads the shared root Spirit config as raw data. Domain packages (`assets`, `tokens`) interpret their own section.
 *
 * Pass `repositoryRoot` to probe the supported filenames under that root, or an explicit `configPath` to read one file.
 * Local cosmiconfig cwd search stays in the assets exporter CLI; automation always uses a repository root.
 *
 * @param configPath - Optional explicit config path.
 * @param options - Optional `repositoryRoot` and whether a missing file is an error.
 */
export async function loadSpiritConfig(
  configPath: string | undefined,
  options: LoadSpiritConfigOptionsRequired,
): Promise<LoadedSpiritConfig>;
export async function loadSpiritConfig(
  configPath?: string,
  options?: LoadSpiritConfigOptions,
): Promise<LoadedSpiritConfig | null>;
export async function loadSpiritConfig(
  configPath?: string,
  options: LoadSpiritConfigOptions = {},
): Promise<LoadedSpiritConfig | null> {
  const required = options.required ?? false;

  if (options.repositoryRoot) {
    const expectedPaths = expectedRepositoryConfigPaths(options.repositoryRoot);
    const requestedPath = configPath ? path.resolve(configPath) : undefined;

    if (requestedPath && !expectedPaths.includes(requestedPath)) {
      throw new ConfigError(`Repository Spirit config must be one of: ${expectedPaths.join(', ')}.`);
    }

    let resolvedConfigPath: string | undefined;

    for (const candidatePath of requestedPath ? [requestedPath] : expectedPaths) {
      try {
        const stats = await lstat(candidatePath);

        if (options.rejectSymlinks && stats.isSymbolicLink()) {
          throw new ConfigError(`Spirit config at ${candidatePath} must not be a symlink.`);
        }

        resolvedConfigPath = candidatePath;
        break;
      } catch (error) {
        if (error instanceof ConfigError) {
          throw error;
        }

        if (!requestedPath && (error as NodeJS.ErrnoException).code === 'ENOENT') {
          continue;
        }

        throw new ConfigError(`Unable to read Spirit config at ${candidatePath}: ${String(error)}`, { cause: error });
      }
    }

    if (!resolvedConfigPath) {
      if (required) {
        throw new ConfigError(
          `Unable to read Spirit config: no supported Spirit configuration at ${path.resolve(options.repositoryRoot)}.`,
        );
      }

      return null;
    }

    return readParsedConfig(resolvedConfigPath);
  }

  if (!configPath) {
    if (required) {
      throw new ConfigError('Unable to find a Spirit configuration file.');
    }

    return null;
  }

  return readParsedConfig(path.resolve(configPath));
}
