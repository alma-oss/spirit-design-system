import fs from 'node:fs/promises';
import path from 'node:path';
import { getRepoRoot } from '@local/config/paths';
import { componentDocsDirectory } from '@local/domains/routing/routes';
import { isValidComponentSlug, slugToComponentName } from '../../../utils/componentSlug';
import { parsePlaygroundConfig, type PlaygroundConfig } from '../playgroundConfig';

/**
 * The interactive playground of a registered component, from `docs/playground.json`. A missing file, invalid JSON,
 * an unregistered component, or a control that does not match the schema means no playground.
 *
 * @param slug
 * @param repoRoot
 */
export const getComponentPlayground = async (
  slug: string,
  repoRoot = getRepoRoot(),
): Promise<PlaygroundConfig | null> => {
  if (!isValidComponentSlug(slug)) {
    return null;
  }

  try {
    const file = path.join(repoRoot, componentDocsDirectory, slugToComponentName(slug), 'docs', 'playground.json');

    return parsePlaygroundConfig(JSON.parse(await fs.readFile(file, 'utf8')));
  } catch {
    return null;
  }
};
