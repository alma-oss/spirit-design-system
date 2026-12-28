import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { ReadmeError } from './errors.js';
import { type ApiPartOptions, type ReadmePart, type ReadmeTarget } from './types.js';

export const COMPONENT_SPECS_DIRECTORY = 'docs/components';
export const README_EXTENSION = 'spirit.readme';
export const COMMON_SECTIONS = 'common';

const PART_KINDS = ['section', 'global', 'api'] as const;
const SECTION_ID = /^[a-z0-9]+(-[a-z0-9]+)*\/[a-z0-9]+(-[a-z0-9]+)*$/;
const GLOBAL_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isStringRecord = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every((item) => typeof item === 'string');

const parseApi = (value: unknown, where: string): ApiPartOptions => {
  if (!isRecord(value) || typeof value.type !== 'string' || value.type.trim() === '') {
    throw new ReadmeError(`${where}: "api" needs a "type", for example "SpiritButtonProps<'button', void, void>".`);
  }

  if (value.typeLinks !== undefined && !isStringRecord(value.typeLinks)) {
    throw new ReadmeError(`${where}: "api.typeLinks" must map a prop name or a type to Markdown text.`);
  }

  if (
    value.exclude !== undefined &&
    !(Array.isArray(value.exclude) && value.exclude.every((n) => typeof n === 'string'))
  ) {
    throw new ReadmeError(`${where}: "api.exclude" must be a list of prop names.`);
  }

  if (value.title !== undefined && (typeof value.title !== 'string' || value.title.trim() === '')) {
    throw new ReadmeError(`${where}: "api.title" must be a non-empty text.`);
  }

  if (
    value.level !== undefined &&
    !(typeof value.level === 'number' && Number.isInteger(value.level) && value.level >= 2 && value.level <= 6)
  ) {
    throw new ReadmeError(`${where}: "api.level" must be a heading level from 2 to 6.`);
  }

  return {
    type: value.type.trim(),
    ...(value.title ? { title: (value.title as string).trim() } : {}),
    ...(value.level ? { level: value.level as number } : {}),
    ...(value.typeLinks ? { typeLinks: value.typeLinks as Record<string, string> } : {}),
    ...(value.exclude ? { exclude: value.exclude as string[] } : {}),
  };
};

const parsePart = (part: unknown, readme: string, where: string): ReadmePart => {
  if (isRecord(part) && 'header' in part) {
    throw new ReadmeError(`${where}: "header" is not a part anymore, the README always starts with the name and the description.`);
  }

  const kinds = isRecord(part) ? PART_KINDS.filter((kind) => kind in part) : [];
  const [kind] = kinds;

  if (!isRecord(part) || kinds.length !== 1 || !kind || Object.keys(part).length !== 1) {
    throw new ReadmeError(
      `${where}: a part must have exactly one key, one of ${PART_KINDS.join(', ')}, got ${JSON.stringify(part)}.`,
    );
  }

  const value = part[kind];

  if (kind === 'api') {
    return { kind, options: parseApi(value, where) };
  }

  if (typeof value !== 'string') {
    throw new ReadmeError(`${where}: "${kind}" must be a string id.`);
  }

  if (kind === 'global') {
    if (!GLOBAL_ID.test(value)) {
      throw new ReadmeError(`${where}: global section id "${value}" must be kebab-case, for example "api-footer".`);
    }

    return { kind, id: value };
  }

  if (!SECTION_ID.test(value)) {
    throw new ReadmeError(`${where}: section id "${value}" must look like "${readme}/basic-usage".`);
  }

  const [folder] = value.split('/');

  if (folder !== COMMON_SECTIONS && folder !== readme) {
    throw new ReadmeError(
      `${where}: section "${value}" is not part of the "${readme}" README, use "${readme}/…" or "${COMMON_SECTIONS}/…".`,
    );
  }

  return { kind, id: value };
};

/**
 * Reads the `spirit.readme` extension of one component spec.
 *
 * @param specFile Absolute path of the component spec
 * @param repoRoot Absolute path of the repository
 * @returns The READMEs the spec builds, none for a spec without the extension
 */
export const readReadmeTargets = (specFile: string, repoRoot: string): ReadmeTarget[] => {
  const spec: unknown = parse(readFileSync(specFile, 'utf8'));

  if (!isRecord(spec) || typeof spec.id !== 'string' || typeof spec.name !== 'string') {
    throw new ReadmeError(`${path.relative(repoRoot, specFile)}: the spec needs "id" and "name".`);
  }

  const extension = isRecord(spec.$extensions) ? spec.$extensions[README_EXTENSION] : undefined;

  if (extension === undefined) {
    return [];
  }

  const component = spec.id;
  const where = `component "${component}"`;

  if (!isRecord(extension)) {
    throw new ReadmeError(`${where}: "$extensions.${README_EXTENSION}" must map README names to their config.`);
  }

  // `context` is a note for readers of the spec, like in the docsite extension.
  return Object.entries(extension)
    .filter(([key, value]) => !(key === 'context' && typeof value === 'string'))
    .map(([readme, config]): ReadmeTarget => {
      const readmeWhere = `${where}, README "${readme}"`;

      if (!isRecord(config) || typeof config.output !== 'string' || !Array.isArray(config.parts)) {
        throw new ReadmeError(`${readmeWhere}: needs "output" and a list of "parts".`);
      }

      const output = path.resolve(path.dirname(specFile), config.output);

      if (path.extname(output) !== '.md' || path.relative(repoRoot, output).startsWith('..')) {
        throw new ReadmeError(`${readmeWhere}: "output" must be a Markdown file inside the repository.`);
      }

      if (config.parts.length === 0) {
        throw new ReadmeError(`${readmeWhere}: "parts" is empty.`);
      }

      return {
        component,
        readme,
        name: spec.name as string,
        description: typeof spec.description === 'string' ? spec.description.trim() : '',
        output,
        parts: config.parts.map((part, index) => parsePart(part, readme, `${readmeWhere}, part ${index + 1}`)),
      };
    });
};

/** File name of the spec in a component folder: the folder name in PascalCase, `split-tag` → `SplitTag.dsds.yaml`. */
export const componentSpecFileName = (folder: string): string =>
  `${folder
    .split('-')
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join('')}.dsds.yaml`;

/** Every README that the component specs build, in the order of the component folders. */
export const loadReadmeTargets = (repoRoot: string, only?: string): ReadmeTarget[] => {
  const root = path.join(repoRoot, COMPONENT_SPECS_DIRECTORY);

  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && (only === undefined || entry.name === only))
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      try {
        return readReadmeTargets(path.join(root, entry.name, componentSpecFileName(entry.name)), repoRoot);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
          return [];
        }

        throw error;
      }
    });
};
