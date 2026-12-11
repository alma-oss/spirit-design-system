import fs from 'node:fs/promises';
import path from 'node:path';
import { getRepoRoot } from '@local/config/paths';
import { componentDocsDirectory } from '@local/domains/routing/routes';
import { isValidComponentSlug, slugToComponentName } from '../../../utils/componentSlug';
import { parsePlaygroundFile, type PlaygroundFile } from '../playgroundConfig';

const componentDirectory = (slug: string, repoRoot: string) =>
  path.join(repoRoot, componentDocsDirectory, slugToComponentName(slug));

/**
 * Component docs config (`docs/playground.json`): links, hidden tabs, and the interactive playground for
 * registered components. A missing file, invalid JSON, or a control that does not match the schema is treated
 * as no file.
 *
 * @param slug
 * @param repoRoot
 */
export const getComponentPlayground = async (
  slug: string,
  repoRoot = getRepoRoot(),
): Promise<PlaygroundFile | null> => {
  if (!isValidComponentSlug(slug)) {
    return null;
  }

  try {
    const raw = await fs.readFile(path.join(componentDirectory(slug, repoRoot), 'docs', 'playground.json'), 'utf8');

    return parsePlaygroundFile(JSON.parse(raw));
  } catch {
    return null;
  }
};
