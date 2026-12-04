import { ConfigError } from './errors';

export const TOKEN_GIT_TEMPLATE_PLACEHOLDERS = ['brand', 'out', 'owner', 'repo', 'slug'] as const;

/**
 * One Figma tokens file and where its generated files go in the repository that holds the config. Fields only the
 * tokens exporter applies, such as `fontReplacements`, are not read here.
 */
export type TokenTarget = {
  /** Figma file key of the tokens file; a library publish of this file triggers the sync. */
  fileKey: string;
  brand: string;
  /** Output directory relative to the repository root. */
  out: string;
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

const readString = (target: Record<string, unknown>, field: string, label: string, configPath: string): string => {
  const value = target[field];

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

const readTemplate = (target: Record<string, unknown>, field: string, label: string, configPath: string) => {
  if (target[field] === undefined) {
    return undefined;
  }

  const template = readString(target, field, label, configPath);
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

const parseTokenTarget = (value: unknown, index: number, configPath: string): TokenTarget => {
  const label = `tokens.targets[${index}]`;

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

  const target: TokenTarget = { fileKey, brand, out };

  GIT_TEMPLATE_FIELDS.forEach((field) => {
    const template = readTemplate(value, field, label, configPath);

    if (template !== undefined) {
      target[field] = template;
    }
  });

  return target;
};

/**
 * Reads and validates `tokens.targets` of a parsed root Spirit config. A missing `tokens` or `targets` key yields an
 * empty list.
 *
 * @param config - Parsed Spirit config.
 * @param configPath - Path of the config file, used in error messages.
 */
export const parseTokenTargets = (config: unknown, configPath: string): TokenTarget[] => {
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

  const parsed = targets.map((target, index) => parseTokenTarget(target, index, configPath));
  const seen = new Set<string>();

  parsed.forEach(({ fileKey, brand, out }, index) => {
    const identity = `${fileKey}\u0000${brand}\u0000${out}`;

    if (seen.has(identity)) {
      throw new ConfigError(
        `Spirit config at ${configPath}: "tokens.targets[${index}]" duplicates an earlier target with the same fileKey, brand and out.`,
      );
    }

    seen.add(identity);
  });

  return parsed;
};
