import {
  type ComponentSpec,
  type ComponentSpecTabId,
  loadComponentSpecs,
} from '@local/domains/components/repositories/componentSpecsRepository';
import {
  COMPONENT_PLATFORMS,
  getPlatformStatusLabel,
  getStabilityLabel,
} from '@local/domains/components/utils/componentPlatforms';
import { slugToComponentName } from '@local/domains/components/utils/componentSlug';
import { readAllowedMarkdown } from '@local/domains/content/contentRepository';
import { bulletList, pageFromSource, type DocumentedPage, type Roots } from './page';

const TAB_LABELS: Partial<Record<ComponentSpecTabId, string>> = {
  design: 'Design',
  accessibility: 'Accessibility',
  web: 'Web',
  react: 'React',
};

const renderStatus = ({ isExperimental, platforms }: ComponentSpec): string => {
  const items = COMPONENT_PLATFORMS.map((platform) => {
    const { status, tooltip } = platforms[platform];
    const label = getPlatformStatusLabel(platform, status);

    return tooltip ? `- ${label} (${tooltip})` : `- ${label}`;
  });

  return `## Component Status\n\n${bulletList([`- Status: ${getStabilityLabel(isExperimental)}`, ...items])}`;
};

// The status follows the title, which `renderMarkdownDocument` puts on the first line unless the source has its own.
const insertStatus = (body: string, spec: ComponentSpec): string => {
  const [firstLine = '', ...rest] = body.split('\n');

  return firstLine.startsWith('# ')
    ? `${firstLine}\n\n${renderStatus(spec)}${rest.join('\n')}`
    : `${renderStatus(spec)}\n${body}`;
};

/**
 * Markdown pages of one component: the tabs its spec declares, in the order it declares them.
 * Preview tabs are not Markdown, and placeholder tabs have no content yet, so both are skipped.
 *
 * @param spec Component spec
 * @param roots Content and repository roots
 */
const collectSpecPages = async (spec: ComponentSpec, roots: Roots): Promise<DocumentedPage[]> => {
  const componentName = slugToComponentName(spec.id);
  const pages = await Promise.all(
    spec.tabs.map(async ({ id, source, placeholder }): Promise<DocumentedPage | null> => {
      if (source.kind !== 'markdown' || placeholder) {
        return null;
      }

      const raw = await readAllowedMarkdown(source.path, roots.contentRoot, roots.repoRoot);

      if (!raw) {
        return null;
      }

      // Only the guidelines tab lives at the component URL itself. Every other Markdown tab has a label.
      const label = id === 'guidelines' ? null : TAB_LABELS[id];
      const page = pageFromSource(
        label ? `/components/${spec.id}/${id}` : `/components/${spec.id}`,
        'components',
        label ? `${componentName} — ${label}` : componentName,
        raw,
        spec.description,
        componentName,
      );

      // The spec owns the description of the component, whatever the Markdown opens with.
      return {
        ...page,
        description: spec.description,
        body: id === 'guidelines' ? insertStatus(page.body, spec) : page.body,
      };
    }),
  );

  return pages.filter((page): page is DocumentedPage => page !== null);
};

const renderComponentCatalog = (specs: ComponentSpec[]): DocumentedPage => {
  const items = specs.map(({ id, description }) => `- [${slugToComponentName(id)}](/components/${id}): ${description}`);

  return {
    path: '/components',
    title: 'Components',
    section: 'components',
    description: 'Components',
    body: `# Components\n\n${bulletList(items)}`,
  };
};

/**
 * Component catalog plus every Markdown tab, one component at a time, sorted by URL slug.
 * The catalog lists every component and links to its component page, which is the guidelines tab.
 *
 * @param roots Content and repository roots
 */
export const collectComponentPages = async (roots: Roots): Promise<DocumentedPage[]> => {
  const specs = loadComponentSpecs(roots.repoRoot);
  const pages = await specs.reduce<Promise<DocumentedPage[]>>(async (previous, spec) => {
    const collected = await previous;

    collected.push(...(await collectSpecPages(spec, roots)));

    return collected;
  }, Promise.resolve([]));

  return [renderComponentCatalog(specs), ...pages];
};
