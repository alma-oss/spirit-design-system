export { loadConfig, type LoadConfigOptions } from './load';
export { assertRelativeOutputPath } from './paths';
export { filterTargets, resolveConfig } from './resolve';
export { assetsConfigSchema, describeConfigIssues, parseAssetsConfig, spiritConfigSchema } from './schema';
export { parseSpiritConfigSource } from '@alma-oss/spirit-exporter-shared/config';
export type { AssetsConfig } from '../types';
