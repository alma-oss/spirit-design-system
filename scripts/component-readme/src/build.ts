import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderApiTable } from './apiTable.js';
import { readApiProps } from './docgenProps.js';
import { ReadmeError } from './errors.js';
import { formatMarkdown } from './formatMarkdown.js';
import { COMPONENT_SPECS_DIRECTORY, loadReadmeTargets } from './readmeSpec.js';
import { renderReadme, type ReadmeSources } from './renderReadme.js';
import { loadTypeLinks } from './typeLinks.js';
import { type ReadmeTarget } from './types.js';

export const GLOBAL_SECTIONS_DIRECTORY = 'docs/sections';
const SECTIONS_DIRECTORY = 'sections';

const readIfExists = (file: string): string | undefined => (existsSync(file) ? readFileSync(file, 'utf8') : undefined);

const createSources = (repoRoot: string): ReadmeSources => ({
  readSection: (component, id) =>
    readIfExists(path.join(repoRoot, COMPONENT_SPECS_DIRECTORY, component, SECTIONS_DIRECTORY, `${id}.md`)),
  readGlobal: (id) => readIfExists(path.join(repoRoot, GLOBAL_SECTIONS_DIRECTORY, `${id}.md`)),
  renderApi: async ({ type, ...options }) => {
    const { table, links } = renderApiTable(readApiProps(repoRoot, type, loadTypeLinks(repoRoot)), options);

    return { table, definitions: new Map(links.map(({ label, url }) => [label, url])) };
  },
});

/**
 * The content a README must have, formatted like the rest of the repository.
 *
 * @param target README of a component spec
 * @param repoRoot Absolute path of the repository
 * @param sources Where the parts come from, the repository files by default
 */
export const buildReadme = async (
  target: ReadmeTarget,
  repoRoot: string,
  sources: ReadmeSources = createSources(repoRoot),
): Promise<string> => {
  return formatMarkdown(await renderReadme(target, sources), target.output);
};

export interface ReadmeStatus {
  target: ReadmeTarget;
  /** The README on disk is missing or differs from the built one. */
  stale: boolean;
  content: string;
}

/**
 * Builds the READMEs of the component specs and compares them with the files on disk.
 *
 * @param repoRoot Absolute path of the repository
 * @param only Build only the README of one component id
 */
export const buildReadmes = async (repoRoot: string, only?: string): Promise<ReadmeStatus[]> => {
  const targets = loadReadmeTargets(repoRoot, only);

  if (targets.length === 0) {
    throw new ReadmeError(
      only ? `component "${only}" has no "spirit.readme" in its spec.` : 'no README is configured.',
    );
  }

  const statuses: ReadmeStatus[] = [];

  // One README at a time: building the React API reads TypeScript, which is slow and memory hungry.
  for (const target of targets) {
    // eslint-disable-next-line no-await-in-loop
    const content = await buildReadme(target, repoRoot);

    statuses.push({ target, content, stale: readIfExists(target.output) !== content });
  }

  return statuses;
};

export const writeReadme = ({ target, content }: ReadmeStatus): void => {
  mkdirSync(path.dirname(target.output), { recursive: true });
  writeFileSync(target.output, content, 'utf8');
};
