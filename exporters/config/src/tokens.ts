import { ConfigError } from './errors';

/** A search-and-replace pair for the font family of a typography style. */
export type FontReplacement = { search: string; replace: string };

export const TOKEN_GIT_TEMPLATE_PLACEHOLDERS = ['brand', 'out', 'owner', 'repo', 'slug'] as const;

/** Branch, commit and pull request templates used when a repository sets none under `tokens`. */
export const DEFAULT_TOKEN_GIT_TEMPLATES = {
  branch: 'chore/figma-tokens-sync-{slug}',
  commitMessage: 'chore(tokens): sync {brand} tokens from Figma',
  pullRequestTitle: 'Chore(tokens): Sync {brand} tokens from Figma',
} as const;

const isFontReplacement = (value: unknown): value is FontReplacement =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as FontReplacement).search === 'string' &&
  typeof (value as FontReplacement).replace === 'string';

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

/**
 * One Figma tokens file and where its generated files go in the repository that holds the config.
 */
export type TokenSource = {
  /** Figma file key of the tokens file; a library publish of this file triggers the sync. */
  fileKey: string;
  brand: string;
  /** Output directory relative to the repository root. */
  out: string;
  /** Replaces the root `tokens.fontReplacements` for this source when present. */
  fontReplacements?: FontReplacement[];
  branch?: string;
  commitMessage?: string;
  pullRequestTitle?: string;
};

const GIT_TEMPLATE_FIELDS = ['branch', 'commitMessage', 'pullRequestTitle'] as const;
const FILE_KEY_PATTERN = /^[A-Za-z0-9_-]+$/;
const SAFE_BRAND_PATTERN = /^[^\p{Cc}\p{Cf}]+$/u;
const SAFE_OUTPUT_PATH_PATTERN = /^[\p{L}\p{N} ._/-]+$/u;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readString = (source: Record<string, unknown>, field: string, label: string, configPath: string): string => {
  const value = source[field];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.${field}" must be a non-empty string.`);
  }

  return value.trim();
};

const assertRelativeOutputPath = (out: string, label: string, configPath: string): void => {
  const segments = out.replaceAll('\\', '/').split('/');

  if (out.startsWith('/') || out.startsWith('\\') || /^[A-Za-z]:/.test(out)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.out" must be a relative path.`);
  }

  if (segments.some((segment) => segment === '' || segment === '.' || segment === '..')) {
    throw new ConfigError(
      `Spirit config at ${configPath}: "${label}.out" must not contain empty, "." or ".." path segments.`,
    );
  }
};

const readTemplate = (source: Record<string, unknown>, field: string, label: string, configPath: string) => {
  if (source[field] === undefined) {
    return undefined;
  }

  const template = readString(source, field, label, configPath);
  const unknownPlaceholder = [...template.matchAll(/\{([^{}]+)\}/g)]
    .map((match) => match[1])
    .find((placeholder) => !(TOKEN_GIT_TEMPLATE_PLACEHOLDERS as readonly string[]).includes(placeholder));

  if (unknownPlaceholder) {
    throw new ConfigError(
      `Spirit config at ${configPath}: "${label}.${field}" contains an unknown placeholder {${unknownPlaceholder}}.`,
    );
  }

  return template;
};

const parseTokenSource = (value: unknown, index: number, configPath: string): TokenSource => {
  const label = `tokens.sources[${index}]`;

  if (!isRecord(value)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}" must be an object.`);
  }

  const fileKey = readString(value, 'fileKey', label, configPath);
  const brand = readString(value, 'brand', label, configPath);
  const out = readString(value, 'out', label, configPath);

  if (!FILE_KEY_PATTERN.test(fileKey)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.fileKey" must be a valid Figma file key.`);
  }

  if (!SAFE_BRAND_PATTERN.test(brand)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.brand" must contain only safe characters.`);
  }

  if (!SAFE_OUTPUT_PATH_PATTERN.test(out)) {
    throw new ConfigError(`Spirit config at ${configPath}: "${label}.out" must contain only safe characters.`);
  }

  assertRelativeOutputPath(out, label, configPath);

  const source: TokenSource = { fileKey, brand, out };

  if (value.fontReplacements !== undefined) {
    source.fontReplacements = parseFontReplacements(value.fontReplacements, configPath, `${label}.fontReplacements`);
  }

  GIT_TEMPLATE_FIELDS.forEach((field) => {
    const template = readTemplate(value, field, label, configPath);

    if (template !== undefined) {
      source[field] = template;
    }
  });

  return source;
};

/**
 * Reads and validates `tokens.sources` of a parsed root Spirit config. A missing `tokens` or `sources` key yields an
 * empty list.
 *
 * @param config - Parsed Spirit config.
 * @param configPath - Path of the config file, used in error messages.
 */
export const parseTokenSources = (config: unknown, configPath: string): TokenSource[] => {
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

  const { sources } = tokens;

  if (sources === undefined) {
    return [];
  }

  if (!Array.isArray(sources)) {
    throw new ConfigError(`Spirit config at ${configPath}: "tokens.sources" must be an array.`);
  }

  const parsed = sources.map((source, index) => parseTokenSource(source, index, configPath));
  const seen = new Set<string>();

  parsed.forEach(({ fileKey, brand, out }, index) => {
    const identity = `${fileKey}\u0000${brand}\u0000${out}`;

    if (seen.has(identity)) {
      throw new ConfigError(
        `Spirit config at ${configPath}: "tokens.sources[${index}]" duplicates an earlier source with the same fileKey, brand and out.`,
      );
    }

    seen.add(identity);
  });

  return parsed;
};
