export { CONFIG_MODULE_NAME, ROOT_CONFIG_FILE, ROOT_CONFIG_FILES } from '@alma-oss/spirit-exporter-shared/config';
export {
  assertContainedInRoot,
  assertNoSymlinkComponents,
  createGitHubApp,
  formatGitHubActionsOutput,
  isContainedInRoot,
  listAppRepositories,
  readRepositoryConfigFile,
  toTargetSlug,
  type DiscoverTarget,
  type ListedRepository,
} from '@alma-oss/spirit-exporter-shared/github';

export { exportAssets, exportIcons } from './sync/adapters/figma';
export { runCli } from './cli';
export { assertRelativeOutputPath, filterTargets, loadConfig, resolveConfig } from './config';
export { ASSET_DISCOVERY, ASSET_TYPES, CHANGE_TYPES } from './constants';
export { AssetDiscoveryError, ConfigError, FigmaApiError } from './errors';
export { discoverFileKeys, discoverPublishTargets, discoverSyncTargets } from './providers/github';
export type { DiscoverPublishTargets } from './providers/github';
export { confineConfig } from './repository';
export { mirrorAssets, syncAssets } from './sync';
export type {
  AssetExporter,
  AssetType,
  AssetsConfig,
  ChangeType,
  ExportedAsset,
  GitTemplates,
  ResolvedAssetsConfig,
  SyncChange,
  SyncConfig,
  SyncOptions,
  SyncResult,
  SyncTarget,
  TargetSyncResult,
} from './types';
