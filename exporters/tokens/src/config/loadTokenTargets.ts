import {
  ConfigError,
  loadSpiritConfig,
  parseTokenTargets as parseSharedTokenTargets,
  type LoadSpiritConfigOptions,
  type TokenTarget as SharedTokenTarget,
} from '@alma-oss/spirit-exporter-shared/config';

import type { FontReplacement } from '../core/types';
import { readTargetFontReplacements, readTokenTargets } from './loadFontReplacements';

/** A `tokens.targets` entry with the font replacements only this exporter applies. */
export type TokenTarget = SharedTokenTarget & {
  /** Ordered font family replacements of this target. */
  fontReplacements?: FontReplacement[];
};

/**
 * Validates `tokens.targets` of a parsed Spirit config and adds the font replacements of each target.
 *
 * @param config - Parsed Spirit config.
 * @param configPath - Path of the config file, used in error messages.
 */
export const parseTokenTargets = (config: unknown, configPath: string): TokenTarget[] => {
  const sharedTargets = parseSharedTokenTargets(config, configPath);
  const targets = readTokenTargets(config, configPath);

  return sharedTargets.map((target, index) => {
    const fontReplacements = readTargetFontReplacements(targets[index], index, configPath);

    return fontReplacements ? { ...target, fontReplacements } : target;
  });
};

/**
 * Loads one `tokens.targets` entry of the root Spirit config by its output directory. The output directory is unique
 * per target, so it identifies the target without the file key or brand. A missing config or an unknown directory
 * is an error, because the caller asked for a specific target.
 *
 * @param out - Output directory of the target, as written in `tokens.targets[].out`.
 * @param options - Optional path to a Spirit config file and repository loading options.
 */
export const loadTokenTarget = async (
  out: string,
  options: LoadSpiritConfigOptions & { configPath?: string } = {},
): Promise<TokenTarget> => {
  const { configPath, ...loadOptions } = options;
  const loaded = await loadSpiritConfig(configPath, loadOptions);

  if (!loaded) {
    throw new ConfigError('No Spirit config found, so the requested token target cannot be read.');
  }

  const target = parseTokenTargets(loaded.config, loaded.filepath).find((candidate) => candidate.out === out);

  if (!target) {
    throw new ConfigError(`Spirit config at ${loaded.filepath}: no "tokens.targets" entry has out "${out}".`);
  }

  return target;
};
