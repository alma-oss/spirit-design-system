import { ConfigError, loadSpiritConfig, type LoadSpiritConfigOptions } from '@alma-oss/spirit-exporter-shared/config';

import type { FontReplacement } from '../core/types';

export type LoadFontReplacementsOptions = LoadSpiritConfigOptions & {
  /** When set, only the matching `tokens.targets` entry contributes its replacements. */
  fileKey?: string;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isFontReplacement = (value: unknown): value is FontReplacement =>
  isRecord(value) && typeof value.search === 'string' && typeof value.replace === 'string';

/**
 * Validates a list of font replacements.
 *
 * @param value - The raw value from the config.
 * @param configPath - Path of the config file, used in error messages.
 * @param label - Config key of the value, used in error messages.
 */
export const parseFontReplacements = (value: unknown, configPath: string, label: string): FontReplacement[] => {
  if (!Array.isArray(value) || !value.every(isFontReplacement)) {
    throw new ConfigError(
      `Spirit config at ${configPath}: "${label}" must be an array of { search: string, replace: string }.`,
    );
  }

  value.forEach(({ search, replace }, index) => {
    if (!search || !replace) {
      return;
    }

    try {
      // `search` is applied as a regular expression, so a typo should fail here with the config path and index
      RegExp(search.trim(), 'g');
    } catch (error) {
      throw new ConfigError(
        `Spirit config at ${configPath}: "${label}[${index}].search" is not a valid regular expression: ${String(error)}`,
        { cause: error },
      );
    }
  });

  return value;
};

const readTargetFontReplacements = (
  target: unknown,
  index: number,
  configPath: string,
): FontReplacement[] | undefined => {
  const label = `tokens.targets[${index}]`;

  if (!isRecord(target)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}" must be an object.`);
  }

  if (target.font === undefined) {
    return undefined;
  }

  if (!isRecord(target.font)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.font" must be an object.`);
  }

  if (target.font.replacements === undefined) {
    return undefined;
  }

  return parseFontReplacements(target.font.replacements, configPath, `${label}.font.replacements`);
};

/**
 * Reads font replacements from `tokens.targets` in a parsed Spirit config. Each target carries its own ordered pairs.
 * Without `fileKey`, pairs from every target that defines them are concatenated in target order. With `fileKey`, only
 * the matching target is used. Missing config or targets yields an empty list so font names stay as they are in the
 * source.
 *
 * @param config - Parsed Spirit config.
 * @param configPath - Path of the config file, used in error messages.
 * @param fileKey - Optional Figma file key of the target to read.
 */
export const readFontReplacements = (config: unknown, configPath: string, fileKey?: string): FontReplacement[] => {
  if (!isRecord(config)) {
    throw new ConfigError(`Spirit config at ${configPath} must contain a JSON object.`);
  }

  const { tokens } = config;

  if (tokens === undefined) {
    return [];
  }

  if (!isRecord(tokens)) {
    throw new ConfigError(`Spirit config at ${configPath}: "tokens" must be an object.`);
  }

  const { targets } = tokens;

  if (targets === undefined) {
    return [];
  }

  if (!Array.isArray(targets)) {
    throw new ConfigError(`Spirit config at ${configPath}: "tokens.targets" must be an array.`);
  }

  const indexedTargets = targets.map((target, index) => ({ target, index }));

  if (fileKey !== undefined) {
    // Reject malformed targets up front, so the filter below cannot silently drop a broken entry
    indexedTargets.forEach(({ target, index }) => {
      const label = `tokens.targets[${index}]`;

      if (!isRecord(target)) {
        throw new ConfigError(`Spirit config at ${configPath}: "${label}" must be an object.`);
      }

      if (typeof target.fileKey !== 'string' || !target.fileKey) {
        throw new ConfigError(`Spirit config at ${configPath}: "${label}.fileKey" must be a non-empty string.`);
      }
    });
  }

  const selectedTargets =
    fileKey === undefined
      ? indexedTargets
      : indexedTargets.filter(({ target }) => (target as { fileKey: string }).fileKey === fileKey);

  return selectedTargets.flatMap(({ target, index }) => readTargetFontReplacements(target, index, configPath) ?? []);
};

/**
 * Reads `tokens.targets[].font.replacements` from the root Spirit config via the shared exporter config loader.
 * Missing config or missing key yields an empty list so font names stay as they are in the source.
 *
 * @param configPath - Optional path to a Spirit config file.
 * @param options - Optional `repositoryRoot` and `fileKey`, matching the assets exporter loader.
 */
export const loadFontReplacements = async (
  configPath?: string,
  options: LoadFontReplacementsOptions = {},
): Promise<FontReplacement[]> => {
  const { fileKey, ...loadOptions } = options;
  const loaded = await loadSpiritConfig(configPath, loadOptions);

  if (!loaded) {
    return [];
  }

  return readFontReplacements(loaded.config, loaded.filepath, fileKey);
};
