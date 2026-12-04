import { parseTokenSources, type TokenSource as SharedTokenSource } from '@alma-oss/spirit-exporter-config';

import type { FontReplacement } from '../core/types';
import { readTargetFontReplacements, readTokenTargets } from './loadFontReplacements';

/** A `tokens.targets` entry with the font replacements only this exporter applies. */
export type TokenSource = SharedTokenSource & {
  /** Ordered font family replacements of this target. */
  fontReplacements?: FontReplacement[];
};

/**
 * Validates `tokens.targets` of a parsed Spirit config and adds the font replacements of each target.
 *
 * @param config - Parsed Spirit config.
 * @param configPath - Path of the config file, used in error messages.
 */
export const parseTokenTargets = (config: unknown, configPath: string): TokenSource[] => {
  const sources = parseTokenSources(config, configPath);
  const targets = readTokenTargets(config, configPath);

  return sources.map((source, index) => {
    const fontReplacements = readTargetFontReplacements(targets[index], index, configPath);

    return fontReplacements ? { ...source, fontReplacements } : source;
  });
};
