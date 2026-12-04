import {
  parseTokenTargets as parseSharedTokenTargets,
  type TokenTarget as SharedTokenTarget,
} from '@alma-oss/spirit-exporter-config';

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
