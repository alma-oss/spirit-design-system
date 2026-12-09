import {
  assertTargetLimit,
  DEFAULT_ASSETS_GIT_TEMPLATES,
  DEFAULT_TOKENS_GIT_TEMPLATES,
  inspectRepositories,
  resolveDiscoverTargets,
  type DiscoverRepositoriesOptions,
  type DiscoverTarget,
  type RepositoryInspection,
} from '@alma-oss/spirit-exporter-shared/github';
import {
  hasDisjointOutputPaths,
  parseTokenTargets,
  parseTokensGitTemplates,
} from '@alma-oss/spirit-exporter-shared/config';

import { ConfigError } from '../../errors';
import { tryParseOptInConfig } from '../../repository/optIn';

export interface DiscoverSyncTargetsOptions extends DiscoverRepositoriesOptions {
  fileKey?: string;
}

export interface DiscoverPublishTargets {
  assets: DiscoverTarget[];
  tokens: DiscoverTarget[];
}

/** Every resolved target of a config section, and the ones the published Figma file selects. */
interface DiscoverSection {
  all: DiscoverTarget[];
  selected: DiscoverTarget[];
}

const EMPTY_SECTION: DiscoverSection = { all: [], selected: [] };

const discoverAssetsSection = (inspection: RepositoryInspection, fileKey?: string): DiscoverSection => {
  const { config, configFile, label, log } = inspection;
  const optIn = tryParseOptInConfig(config, configFile.path);

  if ('error' in optIn) {
    log(`Skipping ${label}: ${optIn.error}`);

    return EMPTY_SECTION;
  }

  const all = resolveDiscoverTargets(inspection, optIn.config, optIn.config.targets, DEFAULT_ASSETS_GIT_TEMPLATES);

  if (fileKey && optIn.config.fileKey !== fileKey) {
    log(`Skipping ${label}: fileKey does not match the published Figma file.`);

    return { all, selected: [] };
  }

  return { all, selected: all };
};

const discoverTokensSection = (inspection: RepositoryInspection, fileKey?: string): DiscoverSection => {
  const { config, configFile, label, log, redact } = inspection;
  let section;
  let targets;

  try {
    section = parseTokensGitTemplates(config, configFile.path);
    targets = parseTokenTargets(config, configFile.path);
  } catch (error) {
    /* istanbul ignore if -- Parsing converts all validation failures to ConfigError. */
    if (!(error instanceof ConfigError)) {
      throw error;
    }

    log(redact ? `Skipping ${label}: invalid tokens configuration.` : `Skipping ${label}: ${error.message}`);

    return EMPTY_SECTION;
  }

  const all = resolveDiscoverTargets(inspection, section, targets, DEFAULT_TOKENS_GIT_TEMPLATES);
  const selected = all.filter((target) => !fileKey || target.fileKey === fileKey);

  if (all.length > 0 && selected.length === 0) {
    log(`Skipping ${label}: no token target matches the published Figma file.`);
  }

  return { all, selected };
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
    await inspectRepositories(options, (inspection) => discoverAssetsSection(inspection, fileKey).selected)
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

    // Validate the complete repository config first, so a publish of one file sees the same collisions as a manual run.
    const assets = hasAssets ? discoverAssetsSection(inspection, fileKey) : EMPTY_SECTION;
    const tokens = hasTokens ? discoverTokensSection(inspection, fileKey) : EMPTY_SECTION;
    const assetBranches = new Set(assets.all.map(({ branch }) => branch));

    if (!hasDisjointOutputPaths([...assets.all, ...tokens.all])) {
      inspection.log(`Skipping ${inspection.label}: resolved output directories overlap across assets and tokens.`);

      return { assets: [], tokens: [] };
    }

    if (tokens.all.some(({ branch }) => assetBranches.has(branch))) {
      inspection.log(`Skipping ${inspection.label}: resolved git branches are not unique across assets and tokens.`);

      return { assets: [], tokens: [] };
    }

    return {
      assets: assets.selected,
      tokens: tokens.selected,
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
    let targets: Array<{ fileKey: string }> = [];

    try {
      targets = parseTokenTargets(config, configFile.path);
    } catch {
      // An invalid tokens section configures no usable file key.
    }

    return [...('config' in assets ? [assets.config.fileKey] : []), ...targets.map(({ fileKey }) => fileKey)];
  });

  return [...new Set(keys.flat())].sort();
};
