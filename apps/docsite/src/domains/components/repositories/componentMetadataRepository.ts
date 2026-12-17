import fs from 'node:fs/promises';
import path from 'node:path';
import { getRepoRoot } from '@local/config/paths';
import { componentDocsDirectory } from '@local/domains/routing/routes';
import { type ComponentMetadata, parseComponentMetadata } from '../utils/componentMetadata';
import { isValidComponentSlug, slugToComponentName } from '../utils/componentSlug';

/**
 * Reads the component docs config (`docs/playground.json`). Returns null for an invalid slug, a missing file,
 * or invalid JSON.
 *
 * @param slug
 * @param repoRoot
 */
export const readComponentDocsConfig = async (slug: string, repoRoot = getRepoRoot()): Promise<unknown> => {
  if (!isValidComponentSlug(slug)) {
    return null;
  }

  try {
    const file = path.join(repoRoot, componentDocsDirectory, slugToComponentName(slug), 'docs', 'playground.json');

    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return null;
  }
};

/**
 * Links of a component that come from `docs/playground.json` (the Storybook link). The single place that knows where component metadata comes from:
 * `docs/playground.json` for now, so a future source only replaces this function.
 *
 * @param slug
 * @param repoRoot
 */
export const getComponentMetadata = async (slug: string, repoRoot = getRepoRoot()): Promise<ComponentMetadata | null> =>
  parseComponentMetadata(await readComponentDocsConfig(slug, repoRoot));
