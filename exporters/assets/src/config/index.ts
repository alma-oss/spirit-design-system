export { parseSpiritConfigSource } from '@alma-oss/spirit-exporter-shared/config';
export { assertRelativeOutputPath } from '@alma-oss/spirit-exporter-shared/github';

export { loadConfig, type LoadConfigOptions } from './load';
export { filterTargets, resolveConfig } from './resolve';
export { assetsConfigSchema, describeConfigIssues, parseAssetsConfig, spiritConfigSchema } from './schema';
export type { AssetsConfig } from '../types';
