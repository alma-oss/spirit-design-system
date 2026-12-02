import { getComponentDescription as getReadmeDescription } from '../../../../content/componentDocsRepository';
import { componentNameToSlug } from '../../../utils/componentSlug';
import { getComponentDescription } from '../constants/componentDescriptions';
import type { ComponentCatalogEntry } from '../types';
import { getComponentIllustration, readIllustrationSlugs } from './componentIllustrationsRepository';

// The card shows the intro sentence of the component README. The authored copy and the fallback cover components
// whose README has no intro.
const fetchComponentCatalogEntry = async (
  component: string,
  illustrationSlugs: Set<string>,
  repoRoot?: string,
): Promise<ComponentCatalogEntry> => ({
  name: component,
  description:
    (await getReadmeDescription(componentNameToSlug(component), repoRoot)) || getComponentDescription(component),
  illustration: getComponentIllustration(component, illustrationSlugs),
});

export const fetchComponentsCatalog = (components: string[], repoRoot?: string): Promise<ComponentCatalogEntry[]> => {
  const illustrationSlugs = readIllustrationSlugs();

  return Promise.all(components.map((component) => fetchComponentCatalogEntry(component, illustrationSlugs, repoRoot)));
};
