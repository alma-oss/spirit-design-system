import { parseSpiritConfigSource } from '@alma-oss/spirit-exporter-config';

import { createGitHubApp, listAppRepositories, type GitHubAppLike, type ListedRepository } from './app';
import { DISCOVERY_CONCURRENCY } from './constants';
import { readRepositoryConfigFile, type ReadConfigFile } from './contents';
import { ConfigError } from './errors';
import { mapPool } from './pool';

export interface DiscoverRepositoriesOptions {
  appId?: string;
  concurrency?: number;
  createApp?: (appId: string, privateKey: string) => GitHubAppLike;
  listRepositories?: () => AsyncIterable<ListedRepository>;
  log?: (message: string) => void;
  privateKey?: string;
  readConfigFile?: ReadConfigFile;
  redact?: boolean;
}

/**
 * What a section inspector (assets, tokens, ...) receives for one repository whose root Spirit config was read once.
 */
export interface RepositoryInspection {
  /** Parsed root Spirit config. */
  config: unknown;
  configFile: { path: string; ref: string };
  log: (message: string) => void;
  /** Repository name for logs: `owner/name`, or `repository` when redacted. */
  label: string;
  redact: boolean;
  repository: ListedRepository;
}

/**
 * Lists the GitHub App repositories and reads each root Spirit config once. Archived or disabled repositories, missing
 * installation tokens, and missing or unparsable configs are skipped with a log line, so `inspect` only runs for
 * repositories with a usable config.
 *
 * @param options - GitHub App credentials or an injected repository list.
 * @param options.appId
 * @param options.concurrency
 * @param inspect - Interprets the config of one repository.
 * @param options.createApp
 * @param options.listRepositories
 * @param options.log
 * @param options.privateKey
 * @param options.readConfigFile
 * @param options.redact
 * @returns One result per inspected repository.
 */
export const inspectRepositories = async <Result>(
  {
    appId,
    concurrency = DISCOVERY_CONCURRENCY,
    createApp = createGitHubApp,
    listRepositories,
    log = () => undefined,
    privateKey,
    readConfigFile = readRepositoryConfigFile,
    redact = false,
  }: DiscoverRepositoriesOptions,
  inspect: (inspection: RepositoryInspection) => Result,
): Promise<Result[]> => {
  const repositories =
    listRepositories ??
    (() => {
      if (!appId?.trim() || !privateKey?.trim()) {
        throw new ConfigError('GH_APP_CLIENT_ID and GH_APP_PRIVATE_KEY are required.');
      }

      return listAppRepositories(createApp(appId, privateKey));
    });

  const results = await mapPool(repositories(), concurrency, async (repository): Promise<Result[]> => {
    const label = redact ? 'repository' : `${repository.owner}/${repository.name}`;

    if (repository.archived || repository.disabled) {
      log(`Skipping ${label}: repository is archived or disabled.`);

      return [];
    }

    if (!repository.token) {
      log(`Skipping ${label}: installation token was not available.`);

      return [];
    }

    let configFile;

    try {
      configFile = await readConfigFile(repository);
    } catch (error) {
      /* istanbul ignore if -- Config file reads reject with Error instances. */
      if (!(error instanceof Error)) {
        log(`Skipping ${label}: unable to read Spirit configuration.`);

        return [];
      }

      log(redact ? `Skipping ${label}: unable to read Spirit configuration.` : `Skipping ${label}: ${error.message}`);

      return [];
    }

    if (configFile === null) {
      log(`Skipping ${label}: no supported Spirit configuration.`);

      return [];
    }

    let config: unknown;

    try {
      config = parseSpiritConfigSource(configFile.path, configFile.contents);
    } catch {
      log(`Skipping ${label}: ${configFile.path} contains invalid static configuration.`);

      return [];
    }

    return [
      inspect({ config, configFile: { path: configFile.path, ref: configFile.ref }, label, log, redact, repository }),
    ];
  });

  return results.flat();
};
