import type { NavNode } from './contentNavigation';

/**
 * One item of a section's sidebar. It names a page of the generated navigation by its `href`,
 * or it is an item of its own (a group or a docsite page), which needs a `title`.
 */
export interface NavLayoutItem {
  href: string;
  /** Replaces the title of the page. Required for an item that is not a page of the generated navigation. */
  title?: string;
  /** Where the item leads when it has no page of its own. */
  target?: string;
  /** The Spirit icon before the title, instead of the section's icon. Only the first level shows it. */
  icon?: string;
  /** The items under it. Without them, the item keeps the pages it has under it in the generated navigation. */
  children?: NavLayoutItem[];
}

// The order and grouping of the sidebar, by section. The URLs of the pages stay as they are.
// Pages that are not listed follow at the end, in the order of the generated navigation.
const SECTION_NAV_LAYOUT: Record<string, NavLayoutItem[]> = {
  design: [
    // The landing page of the section.
    { href: '/design', title: 'Intro' },
    { href: '/design/colors' },
    { href: '/design/global-tokens/typography' },
    {
      href: '/design/visual-assets',
      title: 'Visual Assets',
      target: '/design/icons',
      children: [{ href: '/design/icons' }, { href: '/design/illustrations' }],
    },
    { href: '/design/global-tokens', title: 'Tokens' },
    { href: '/design/accessibility', title: 'Accessibility' },
    { href: '/design/decision-trees' },
    { href: '/design/rules-and-principles' },
  ],
};

// Sections whose pages show the pages under them as tabs, instead of as items of the sidebar.
// A page is a folder with an `index.md`: the index is the first tab, its sibling pages are the other tabs.
const TABBED_SECTIONS = new Set(['design']);

// Pages that keep the pages under them in the sidebar, without tabs.
const PAGES_WITHOUT_TABS = new Set<string>([]);

// Tabs that come first, right after the overview. The rest follows in the order of the navigation.
const TAB_ORDER = ['spirit-tokens', 'library', 'implementation'];

export const OVERVIEW_TAB_TITLE = 'Overview';

export interface PageTabs {
  /** The page the tabs belong to. */
  page: NavNode;
  tabs: Array<Pick<NavNode, 'title' | 'href'>>;
}

const hasTabs = (section: string, node: NavNode): boolean =>
  TABBED_SECTIONS.has(section) &&
  Boolean(node.hasPage) &&
  (node.children ?? []).length > 0 &&
  !PAGES_WITHOUT_TABS.has(node.href);

// The navigation without the pages that are shown as tabs.
const withoutTabs = (section: string, nodes: NavNode[]): NavNode[] =>
  nodes.map((node) => {
    if (hasTabs(section, node)) {
      return { ...node, children: undefined };
    }

    return node.children ? { ...node, children: withoutTabs(section, node.children) } : node;
  });

const tabRank = (href: string) => {
  const index = TAB_ORDER.indexOf(href.split('/').at(-1) ?? '');

  return index === -1 ? TAB_ORDER.length : index;
};

/**
 * The tabs of the page that holds the current path, as the page itself or as one of its tabs.
 *
 * @param section
 * @param nodes
 * @param currentPath
 */
export const findPageTabs = (section: string, nodes: NavNode[], currentPath: string): PageTabs | undefined => {
  for (const node of nodes) {
    const children = node.children ?? [];

    if (hasTabs(section, node) && (node.href === currentPath || children.some((child) => child.href === currentPath))) {
      const tabs = [...children].sort((left, right) => tabRank(left.href) - tabRank(right.href));

      return {
        page: node,
        tabs: [{ title: OVERVIEW_TAB_TITLE, href: node.href }, ...tabs.map(({ title, href }) => ({ title, href }))],
      };
    }

    const found = findPageTabs(section, children, currentPath);

    if (found) {
      return found;
    }
  }

  return undefined;
};

// The icon before every item of the first level of a section's sidebar, unless its layout item gives another one.
// For now a placeholder, until every category has an icon of its own.
const SECTION_NAV_ICON: Record<string, string> = {
  design: 'placeholder',
};

const indexByHref = (nodes: NavNode[], index = new Map<string, NavNode>()) => {
  for (const node of nodes) {
    index.set(node.href, node);
    indexByHref(node.children ?? [], index);
  }

  return index;
};

const collectLayoutHrefs = (items: NavLayoutItem[], hrefs = new Set<string>()) => {
  for (const item of items) {
    hrefs.add(item.href);
    collectLayoutHrefs(item.children ?? [], hrefs);
  }

  return hrefs;
};

// The pages under a node, without those that the layout places somewhere else.
const withoutPlaced = (nodes: NavNode[], placed: Set<string>): NavNode[] =>
  nodes
    .filter((node) => !placed.has(node.href))
    .map((node) => {
      const children = withoutPlaced(node.children ?? [], placed);

      return { ...node, children: children.length > 0 ? children : undefined };
    });

const buildItems = (items: NavLayoutItem[], pages: Map<string, NavNode>, placed: Set<string>): NavNode[] =>
  items.flatMap((item) => {
    const page = pages.get(item.href);

    if (!page && !item.title) {
      return [];
    }

    const children = item.children
      ? buildItems(item.children, pages, placed)
      : withoutPlaced(page?.children ?? [], placed);
    const target = item.target ?? page?.target;

    return [
      {
        title: item.title ?? page?.title ?? '',
        href: item.href,
        ...(target ? { target } : {}),
        ...(children.length > 0 ? { children } : {}),
      },
    ];
  });

// Arranges the generated navigation of a section by its layout. A section without a layout stays as it is.
export const arrangeSectionNav = (
  section: string,
  nodes: NavNode[],
  layout: NavLayoutItem[] | undefined = SECTION_NAV_LAYOUT[section],
): NavNode[] => {
  const pages = withoutTabs(section, nodes);

  if (!layout) {
    return pages;
  }

  const placed = collectLayoutHrefs(layout);
  const arranged = buildItems(layout, indexByHref(pages), placed);
  const icons = new Map(layout.map((item) => [item.href, item.icon]));
  const sectionIcon = SECTION_NAV_ICON[section];

  return [...arranged, ...withoutPlaced(pages, placed)].map((node) => {
    const icon = icons.get(node.href) ?? sectionIcon;

    return icon ? { ...node, icon } : node;
  });
};
