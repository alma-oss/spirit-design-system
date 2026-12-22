import { existsSync, readFileSync } from 'fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'path';
import { getRepoRoot } from '@local/config/paths';
import { componentDocsDirectory } from '@local/domains/routing/routes';
import { parse as parseYaml } from 'yaml';
import {
  COMPONENT_PLATFORMS,
  COMPONENT_PLATFORM_STATUSES,
  type ComponentPlatform,
  type ComponentPlatformInfo,
  type ComponentPlatformStatus,
  type ComponentPlatforms,
} from '../utils/componentPlatforms';
import { slugToComponentName, slugToDocsFolder, toUnstableSlug } from '../utils/componentSlug';
import { isRecord } from '../utils/isRecord';
import { isPlatformTooltipHref, parsePlatformTooltip } from '../utils/platformTooltip';

/**
 * Component specs: one Design System Documentation Schema (DSDS) document per component, listed in the global
 * `docs/spirit.dsds.yaml`. They are the only source of the component pages: which components exist, which tabs each
 * page offers, their order, and their sources. See `docs/README.md`.
 */
export const COMPONENT_SPECS_INDEX_FILE = 'docs/spirit.dsds.yaml';
export const COMPONENT_SPECS_DIRECTORY = 'docs/components';
export const COMPONENT_SPEC_FILE_SUFFIX = '.dsds.yaml';
export const COMPONENT_SPECS_EXTENSION = 'spirit.docsite';
export const COMPONENT_SPECS_SCHEMA_VERSION = '0.25.1';

export const COMPONENT_SPEC_TAB_IDS = [
  'guidelines',
  'design',
  'accessibility',
  'web',
  'react',
  'web-preview',
  'react-preview',
] as const;

export type ComponentSpecTabId = (typeof COMPONENT_SPEC_TAB_IDS)[number];

export type ComponentSpecTabSource =
  /** Absolute path to a Markdown file. */
  | { kind: 'markdown'; path: string }
  /** Absolute path to a Handlebars `preview.html`. */
  | { kind: 'web-preview'; path: string }
  /** Directory name of a web-react component that ships `preview/index.ts`. */
  | { kind: 'react-preview'; component: string };

export interface ComponentSpecTab {
  id: ComponentSpecTabId;
  source: ComponentSpecTabSource;
  /** The page is shown on the docsite, but its content is not written yet, so the LLM exports skip it. */
  placeholder?: boolean;
}

export interface ComponentSpec {
  /** URL slug, for example `button`. An experimental component has the `unstable-` prefix: `unstable-combobox`. */
  id: string;
  name: string;
  description: string;
  /** Figma link from the `rel: design` ref, shown in the page header. */
  figmaUrl?: string;
  /** True for `status: experimental`, shown as "Unstable". */
  isExperimental: boolean;
  /** Status of the component in Figma, Web, and React, shown in the page header. */
  platforms: ComponentPlatforms;
  tabs: ComponentSpecTab[];
}

const MARKDOWN_TAB_IDS: readonly ComponentSpecTabId[] = ['guidelines', 'design', 'accessibility', 'web', 'react'];

// `docs/components/<id>/<Name>.dsds.yaml`, where the id is kebab-case and the name is the id in PascalCase.
const SPEC_FILE_PATTERN = new RegExp(
  `^${COMPONENT_SPECS_DIRECTORY}/([a-z0-9]+(?:-[a-z0-9]+)*)/[A-Za-z0-9]+${COMPONENT_SPEC_FILE_SUFFIX.replace(/\./g, '\\.')}$`,
);

const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

const isInside = (parent: string, child: string): boolean => {
  const path = relative(parent, child);

  return path !== '' && !path.startsWith('..') && !isAbsolute(path);
};

class ComponentSpecError extends Error {
  constructor(message: string) {
    super(`Component specs: ${message}`);
    this.name = 'ComponentSpecError';
  }
}

/**
 * Repository-relative path of the spec of one component. The file is named after its folder, in PascalCase.
 *
 * @param id Spec id, the name of its folder
 */
export const componentSpecFile = (id: string): string =>
  `${COMPONENT_SPECS_DIRECTORY}/${id}/${slugToComponentName(id)}${COMPONENT_SPEC_FILE_SUFFIX}`;

const tabLabel = (spec: string, tab: string) => `component "${spec}", tab "${tab}"`;

/**
 * Resolve a source path the way DSDS resolves relative paths: from the folder of the document that holds it.
 *
 * @param repoRoot Repository root, which no source may leave
 * @param documentFolder Absolute folder of the spec document
 * @param location Path as written in the spec
 * @param extension Required file extension
 * @param label Component and tab, used in messages
 */
const resolveSourceFile = (
  repoRoot: string,
  documentFolder: string,
  location: unknown,
  extension: string,
  label: string,
): string => {
  if (!isNonEmptyString(location) || isAbsolute(location)) {
    throw new ComponentSpecError(`${label}: source path must be relative to the spec file, got "${location}".`);
  }

  const resolved = resolve(documentFolder, location);

  if (!isInside(resolve(repoRoot), resolved)) {
    throw new ComponentSpecError(`${label}: source path "${location}" leaves the repository.`);
  }

  if (!resolved.endsWith(extension)) {
    throw new ComponentSpecError(`${label}: source path "${location}" must end with "${extension}".`);
  }

  if (!existsSync(resolved)) {
    throw new ComponentSpecError(`${label}: source file "${location}" does not exist.`);
  }

  return resolved;
};

const parseTabSource = (
  specId: string,
  tabId: ComponentSpecTabId,
  source: unknown,
  documentFolder: string,
  repoRoot: string,
): ComponentSpecTabSource => {
  const label = tabLabel(specId, tabId);

  if (!isRecord(source) || !isNonEmptyString(source.kind)) {
    throw new ComponentSpecError(`${label}: source must be a map with a "kind".`);
  }

  if (MARKDOWN_TAB_IDS.includes(tabId)) {
    if (source.kind !== 'markdown') {
      throw new ComponentSpecError(`${label}: source kind must be "markdown", got "${source.kind}".`);
    }

    return { kind: 'markdown', path: resolveSourceFile(repoRoot, documentFolder, source.path, '.md', label) };
  }

  if (tabId === 'web-preview') {
    if (source.kind !== 'web-preview') {
      throw new ComponentSpecError(`${label}: source kind must be "web-preview", got "${source.kind}".`);
    }

    return { kind: 'web-preview', path: resolveSourceFile(repoRoot, documentFolder, source.path, '.html', label) };
  }

  if (source.kind !== 'react-preview') {
    throw new ComponentSpecError(`${label}: source kind must be "react-preview", got "${source.kind}".`);
  }

  const component = slugToComponentName(specId);

  if (source.component !== component) {
    throw new ComponentSpecError(`${label}: source component must be "${component}", got "${source.component}".`);
  }

  const previewModule = join(componentDocsDirectory, component, 'preview', 'index.ts');

  if (!existsSync(resolve(repoRoot, previewModule))) {
    throw new ComponentSpecError(`${label}: preview module "${previewModule}" does not exist.`);
  }

  return { kind: 'react-preview', component };
};

const parseTabs = (specId: string, tabs: unknown, documentFolder: string, repoRoot: string): ComponentSpecTab[] => {
  if (!Array.isArray(tabs) || tabs.length === 0) {
    throw new ComponentSpecError(
      `component "${specId}": "$extensions.${COMPONENT_SPECS_EXTENSION}.tabs" must list tabs.`,
    );
  }

  const seen = new Set<string>();

  const parsed = tabs.map((tab): ComponentSpecTab => {
    const id = isRecord(tab) ? tab.id : undefined;

    if (!COMPONENT_SPEC_TAB_IDS.includes(id as ComponentSpecTabId)) {
      throw new ComponentSpecError(
        `component "${specId}": unknown tab "${String(id)}", expected one of ${COMPONENT_SPEC_TAB_IDS.join(', ')}.`,
      );
    }

    const tabId = id as ComponentSpecTabId;

    if (seen.has(tabId)) {
      throw new ComponentSpecError(`${tabLabel(specId, tabId)}: tab is listed more than once.`);
    }

    seen.add(tabId);

    const { source, placeholder } = tab as Record<string, unknown>;

    if (placeholder !== undefined && typeof placeholder !== 'boolean') {
      throw new ComponentSpecError(`${tabLabel(specId, tabId)}: "placeholder" must be true or false.`);
    }

    return {
      id: tabId,
      source: parseTabSource(specId, tabId, source, documentFolder, repoRoot),
      ...(placeholder ? { placeholder } : {}),
    };
  });

  if (parsed[0]?.id !== 'guidelines') {
    throw new ComponentSpecError(`component "${specId}": the first tab must be "guidelines".`);
  }

  return parsed;
};

const parsePlatform = (specId: string, platform: ComponentPlatform, value: unknown): ComponentPlatformInfo => {
  const label = `component "${specId}", platform "${platform}"`;

  if (!isRecord(value)) {
    throw new ComponentSpecError(`${label}: a map with a "status" is required.`);
  }

  const { status, tooltip } = value;

  if (!COMPONENT_PLATFORM_STATUSES.includes(status as ComponentPlatformStatus)) {
    throw new ComponentSpecError(
      `${label}: unknown status "${String(status)}", expected one of ${COMPONENT_PLATFORM_STATUSES.join(', ')}.`,
    );
  }

  if (tooltip !== undefined && !isNonEmptyString(tooltip)) {
    throw new ComponentSpecError(`${label}: "tooltip" must be a non-empty text.`);
  }

  const links = parsePlatformTooltip(tooltip ?? '').filter(({ href }) => href !== undefined);

  links.forEach(({ text, href = '' }) => {
    if (!isNonEmptyString(text)) {
      throw new ComponentSpecError(`${label}: "tooltip" link to "${href}" must have a text.`);
    }

    if (!isPlatformTooltipHref(href)) {
      throw new ComponentSpecError(
        `${label}: "tooltip" link target must be a site path starting with one "/" or an absolute https URL, got "${href}".`,
      );
    }
  });

  return { status: status as ComponentPlatformStatus, ...(tooltip !== undefined && { tooltip: tooltip.trim() }) };
};

/**
 * Status of a component on every platform. All platforms are required, so a missing one is never shown as a guess.
 *
 * @param specId Component id
 * @param platforms `platforms` of the docsite extension
 */
const parsePlatforms = (specId: string, platforms: unknown): ComponentPlatforms => {
  if (!isRecord(platforms)) {
    throw new ComponentSpecError(
      `component "${specId}": "$extensions.${COMPONENT_SPECS_EXTENSION}.platforms" must list ${COMPONENT_PLATFORMS.join(', ')}.`,
    );
  }

  const unknownPlatform = Object.keys(platforms).find((key) => !COMPONENT_PLATFORMS.includes(key as ComponentPlatform));

  if (unknownPlatform !== undefined) {
    throw new ComponentSpecError(
      `component "${specId}": unknown platform "${unknownPlatform}", expected one of ${COMPONENT_PLATFORMS.join(', ')}.`,
    );
  }

  return {
    figma: parsePlatform(specId, 'figma', platforms.figma),
    web: parsePlatform(specId, 'web', platforms.web),
    react: parsePlatform(specId, 'react', platforms.react),
  };
};

/**
 * The Figma link of a component: its `rel: design` ref. A component may have at most one, and it must be
 * an absolute `https` URL, because the page header links to it.
 *
 * @param id Component id
 * @param refs `refs` of the component document
 */
const parseFigmaUrl = (id: string, refs: unknown): string | undefined => {
  const designRefs = Array.isArray(refs) ? refs.filter((ref) => isRecord(ref) && ref.rel === 'design') : [];

  if (designRefs.length === 0) {
    return undefined;
  }

  if (designRefs.length > 1) {
    throw new ComponentSpecError(`component "${id}": only one "rel: design" ref is allowed in "refs".`);
  }

  const { href } = designRefs[0] as Record<string, unknown>;

  if (!isNonEmptyString(href) || !URL.canParse(href) || new URL(href).protocol !== 'https:') {
    throw new ComponentSpecError(`component "${id}": the "rel: design" ref must have an absolute https "href".`);
  }

  return href;
};

/**
 * Validate one component document. Throws with the component, tab, and source that are wrong.
 *
 * @param raw Contents of the component document
 * @param expectedId Component id that the document's location promises
 * @param repoRoot Repository root
 */
export const parseComponentSpec = (raw: string, expectedId: string, repoRoot: string): ComponentSpec => {
  const file = componentSpecFile(expectedId);
  const parsed: unknown = parseYaml(raw);

  if (!isRecord(parsed) || parsed.kind !== 'component') {
    throw new ComponentSpecError(`${file} must be a DSDS document with "kind: component".`);
  }

  const { id, name, description } = parsed;

  if (id !== expectedId) {
    throw new ComponentSpecError(`${file}: "id" must be "${expectedId}", the name of its folder.`);
  }

  if (!isNonEmptyString(name) || !isNonEmptyString(description)) {
    throw new ComponentSpecError(`component "${id}": "name" and "description" are required.`);
  }

  const extensions = isRecord(parsed.$extensions) ? parsed.$extensions : {};
  const docsite = extensions[COMPONENT_SPECS_EXTENSION];

  if (!isRecord(docsite)) {
    throw new ComponentSpecError(`component "${id}": "$extensions.${COMPONENT_SPECS_EXTENSION}" is required.`);
  }

  const documentFolder = dirname(resolve(repoRoot, file));
  const metadata = isRecord(parsed.metadata) ? parsed.metadata : {};
  const isExperimental = isRecord(metadata.status) && metadata.status.status === 'experimental';
  // Folders, files, and ids carry no `unstable-` prefix, only the status says that a component is experimental.
  const slug = isExperimental ? toUnstableSlug(expectedId) : expectedId;

  const figmaUrl = parseFigmaUrl(id, parsed.refs);

  return {
    id: slug,
    name,
    description,
    ...(figmaUrl && { figmaUrl }),
    isExperimental,
    platforms: parsePlatforms(slug, docsite.platforms),
    tabs: parseTabs(slug, docsite.tabs, documentFolder, repoRoot),
  };
};

/**
 * Spec ids in the order the global spec lists them. Every `rel: file` ref, relative to the global spec, must point
 * at `docs/components/<id>/<Name>.dsds.yaml`, and each id may appear once.
 *
 * @param repoRoot Repository root
 */
const listComponentSpecIds = (repoRoot: string): string[] => {
  const indexFile = resolve(repoRoot, COMPONENT_SPECS_INDEX_FILE);

  if (!existsSync(indexFile)) {
    throw new ComponentSpecError(`${COMPONENT_SPECS_INDEX_FILE} does not exist.`);
  }

  const index: unknown = parseYaml(readFileSync(indexFile, 'utf8'));

  if (!isRecord(index) || index.schemaVersion !== COMPONENT_SPECS_SCHEMA_VERSION) {
    throw new ComponentSpecError(
      `${COMPONENT_SPECS_INDEX_FILE} must be a DSDS base document with schemaVersion "${COMPONENT_SPECS_SCHEMA_VERSION}".`,
    );
  }

  const refs = Array.isArray(index.refs) ? index.refs : [];
  const ids = new Set<string>();

  refs
    .filter((ref) => isRecord(ref) && ref.rel === 'file')
    .forEach((ref) => {
      const { href } = ref as Record<string, unknown>;
      // Like every relative path in DSDS, `href` is resolved from the folder of the document that holds it.
      const file = isNonEmptyString(href) ? resolve(dirname(indexFile), href) : '';
      const location = file && relative(repoRoot, file).split(sep).join('/');
      const id = location.match(SPEC_FILE_PATTERN)?.[1];

      if (id && slugToDocsFolder(id) !== id) {
        throw new ComponentSpecError(
          `${COMPONENT_SPECS_INDEX_FILE}: "${String(href)}" must not use the "unstable-" prefix, set "status: experimental" in the spec instead.`,
        );
      }

      if (!id || location !== componentSpecFile(id)) {
        throw new ComponentSpecError(
          `${COMPONENT_SPECS_INDEX_FILE}: "${String(href)}" must point at ${COMPONENT_SPECS_DIRECTORY}/<id>/<Name>${COMPONENT_SPEC_FILE_SUFFIX} with a kebab-case id and the same name in PascalCase.`,
        );
      }

      if (ids.has(id)) {
        throw new ComponentSpecError(`${COMPONENT_SPECS_INDEX_FILE}: component "${id}" is listed more than once.`);
      }

      if (!existsSync(resolve(repoRoot, location))) {
        throw new ComponentSpecError(`${COMPONENT_SPECS_INDEX_FILE}: "${href}" does not exist.`);
      }

      ids.add(id);
    });

  return [...ids];
};

const readComponentSpec = (id: string, repoRoot: string): ComponentSpec =>
  parseComponentSpec(readFileSync(resolve(repoRoot, componentSpecFile(id)), 'utf8'), id, repoRoot);

/**
 * Load and validate every component spec, sorted by URL slug. Any problem throws, so a broken spec stops the build.
 *
 * @param repoRoot Repository root
 */
export const loadComponentSpecs = (repoRoot = getRepoRoot()): ComponentSpec[] =>
  listComponentSpecIds(repoRoot)
    .map((id) => readComponentSpec(id, repoRoot))
    .sort((a, b) => (a.id < b.id ? -1 : 1));

/**
 * The spec of one component, or null when the global spec does not list it.
 *
 * @param slug Component URL slug
 * @param repoRoot Repository root
 */
export const getComponentSpec = (slug: string, repoRoot = getRepoRoot()): ComponentSpec | null => {
  const id = slugToDocsFolder(slug);

  if (!listComponentSpecIds(repoRoot).includes(id)) {
    return null;
  }

  const spec = readComponentSpec(id, repoRoot);

  // An experimental component answers only to its `unstable-` URL, and a stable one only to the plain one.
  return spec.id === slug ? spec : null;
};

/**
 * Source of one tab, or null when the component has no spec or its spec does not declare the tab.
 *
 * @param slug Component URL slug
 * @param tab Tab id, which is also its route segment
 * @param repoRoot Repository root
 */
export const getComponentSpecTab = (
  slug: string,
  tab: ComponentSpecTabId,
  repoRoot = getRepoRoot(),
): ComponentSpecTabSource | null => getComponentSpec(slug, repoRoot)?.tabs.find(({ id }) => id === tab)?.source ?? null;

/**
 * Absolute path of a Markdown or web preview tab, or null when the tab is not declared.
 *
 * @param slug Component URL slug
 * @param tab Tab id
 * @param repoRoot Repository root
 */
export const getComponentSpecTabPath = (
  slug: string,
  tab: ComponentSpecTabId,
  repoRoot = getRepoRoot(),
): string | null => {
  const source = getComponentSpecTab(slug, tab, repoRoot);

  return source && 'path' in source ? source.path : null;
};

/**
 * Component names of every spec, sorted by URL slug, for example `UNSTABLE_Combobox`.
 *
 * @param repoRoot Repository root
 */
export const listSpecComponentNames = (repoRoot = getRepoRoot()): string[] =>
  loadComponentSpecs(repoRoot).map(({ id }) => slugToComponentName(id));
