import { getRepoRoot } from '@local/config/paths';
import { readComponentDocsConfig } from '../../../repositories/componentMetadataRepository';
import { parsePlaygroundConfig, type PlaygroundConfig } from '../playgroundConfig';

/**
 * The interactive playground of a registered component, from `docs/playground.json`. A missing file, invalid JSON,
 * an unregistered component, or a control that does not match the schema means no playground. The component's
 * Storybook link is read separately by `getComponentMetadata`, so it stays available in all these cases.
 *
 * @param slug
 * @param repoRoot
 */
export const getComponentPlayground = async (
  slug: string,
  repoRoot = getRepoRoot(),
): Promise<PlaygroundConfig | null> => parsePlaygroundConfig(await readComponentDocsConfig(slug, repoRoot));
