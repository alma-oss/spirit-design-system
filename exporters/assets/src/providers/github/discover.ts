import {
  assertTargetLimit,
  inspectRepositories,
  resolveDiscoverTargets,
  type DiscoverRepositoriesOptions,
  type DiscoverTarget,
  type RepositoryInspection,
} from '@alma-oss/spirit-exporter-github';
import { DEFAULT_TOKEN_GIT_TEMPLATES, parseTokenSources } from '@alma-oss/spirit-exporter-config';

import { DEFAULT_GIT_TEMPLATES } from '../../constants';
import { ConfigError } from '../../errors';
import { tryParseOptInConfig } from '../../repository/optIn';

export interface DiscoverSyncTargetsOptions extends DiscoverRepositoriesOptions {
  fileKey?: string;
}

export interface DiscoverPublishTargets {
  assets: DiscoverTarget[];
  tokens: DiscoverTarget[];
}

const discoverAssetsSection = (inspection: RepositoryInspection, fileKey?: string): DiscoverTarget[] => {
  const { config, configFile, label, log } = inspection;
  const optIn = tryParseOptInConfig(config, configFile.path);

  if ('error' in optIn) {
    log(`Skipping ${label}: ${optIn.error}`);

    return [];
  }

  if (fileKey && optIn.config.fileKey !== fileKey) {
    log(`Skipping ${label}: fileKey does not match the published Figma file.`);

    return [];
  }

  return resolveDiscoverTargets(inspection, optIn.config, optIn.config.targets, DEFAULT_GIT_TEMPLATES);
};

const discoverTokensSection = (inspection: RepositoryInspection, fileKey?: string): DiscoverTarget[] => {
  const { config, configFile, label, log, redact } = inspection;
  let sources;

  try {
    sources = parseTokenSources(config, configFile.path);
  } catch (error) {
    /* istanbul ignore if -- Parsing converts all validation failures to ConfigError. */
    if (!(error instanceof ConfigError)) {
      throw error;
    }

    log(redact ? `Skipping ${label}: invalid tokens configuration.` : `Skipping ${label}: ${error.message}`);

    return [];
  }

  const matching = sources.filter((source) => !fileKey || source.fileKey === fileKey);

  if (sources.length > 0 && matching.length === 0) {
    log(`Skipping ${label}: no token source matches the published Figma file.`);
  }

  return resolveDiscoverTargets(inspection, {}, matching, DEFAULT_TOKEN_GIT_TEMPLATES);
};

/**
 * Discovers the assets targets of the repositories the GitHub App can see. Kept for the assets-only flow; the router
 * uses {@link discoverPublishTargets}.
 *
 * @param options.fileKey
 * @param options - GitHub App credentials or an injected repository list, and an optional Figma file key.
 */
export const discoverSyncTargets = async ({ fileKey, ...options }: DiscoverSyncTargetsOptions = {}): Promise<{
  include: DiscoverTarget[];
}> => {
  const include = (
    await inspectRepositories(options, (inspection) => discoverAssetsSection(inspection, fileKey))
  ).flat();

  assertTargetLimit('asset', include);

  return { include };
};

/**
 * Reads each repository config once and returns the assets and tokens targets whose Figma file key matches.
 *
 * @param options.fileKey
 * @param options - GitHub App credentials or an injected repository list, and the published Figma file key.
 */
export const discoverPublishTargets = async ({
  fileKey,
  ...options
}: DiscoverSyncTargetsOptions): Promise<DiscoverPublishTargets> => {
  const results = await inspectRepositories(options, (inspection) => {
    const hasAssets =
      typeof inspection.config === 'object' && inspection.config !== null && 'assets' in inspection.config;
    const hasTokens =
      typeof inspection.config === 'object' && inspection.config !== null && 'tokens' in inspection.config;

    if (!hasAssets && !hasTokens) {
      inspection.log(`Skipping ${inspection.label}: no assets or tokens configuration.`);
    }

    return {
      assets: hasAssets ? discoverAssetsSection(inspection, fileKey) : [],
      tokens: hasTokens ? discoverTokensSection(inspection, fileKey) : [],
    };
  });
  const assets = results.flatMap((result) => result.assets);
  const tokens = results.flatMap((result) => result.tokens);

  assertTargetLimit('asset', assets);
  assertTargetLimit('token', tokens);

  return { assets, tokens };
};

/**
 * Collects the Figma file keys that any repository configures for assets or tokens, so a webhook can be created for
 * each. Invalid sections are ignored here; discovery reports them.
 *
 * @param options - GitHub App credentials or an injected repository list.
 */
export const discoverFileKeys = async (options: DiscoverRepositoriesOptions): Promise<string[]> => {
  const keys = await inspectRepositories(options, ({ config, configFile }) => {
    const assets = tryParseOptInConfig(config, configFile.path);
    let sources: Array<{ fileKey: string }> = [];

    try {
      sources = parseTokenSources(config, configFile.path);
    } catch {
      // An invalid tokens section configures no usable file key.
    }

    return [...('config' in assets ? [assets.config.fileKey] : []), ...sources.map(({ fileKey }) => fileKey)];
  });

  return [...new Set(keys.flat())].sort();
};
