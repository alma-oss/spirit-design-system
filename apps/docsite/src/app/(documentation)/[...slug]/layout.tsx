import fs from 'node:fs/promises';
import { isDocSection, isSafeSlug } from '@local/domains/content/constants';
import { listSectionNav } from '@local/domains/content/contentNavigation';
import { resolveCanonicalFile } from '@local/domains/content/contentRepository';
import { slugToDisplayName, titleForSiblingPage } from '@local/domains/content/pageTitle';
import { parseCanonicalFrontmatter } from '@local/domains/content/parseFrontmatter';
import { arrangeSectionNav, findPageTabs } from '@local/domains/content/sectionNavLayout';
import PageTabs from '@local/domains/content/ui/PageTabs';
import Sidebar from '@local/domains/content/ui/Sidebar';
import { PageIntro, PageShell, PageShellSidebar, TableOfContents } from '@local/ui/PageShell';
import { notFound } from 'next/navigation';
import { type ReactNode } from 'react';

interface DocsSlugLayoutProps {
  children: ReactNode;
  params: Promise<{ slug: string[] }>;
}

const DocsSlugLayout = async ({ children, params }: DocsSlugLayoutProps) => {
  const { slug } = await params;

  if (!isSafeSlug(slug) || !isDocSection(slug[0] ?? '')) {
    notFound();
  }

  const currentPath = `/${slug.join('/')}`;
  const section = slug[0] ?? '';
  const sectionNav = await listSectionNav(section);
  const nav = arrangeSectionNav(section, sectionNav);
  const pageTabs = findPageTabs(section, sectionNav, currentPath);
  const resolved = await resolveCanonicalFile(slug);

  if (!resolved) {
    notFound();
  }

  let title = resolved.title ?? slugToDisplayName(slug.at(-1) ?? section);

  if (!resolved.title && resolved.kind === 'page') {
    const raw = await fs.readFile(resolved.filePath, 'utf8');
    const parsedTitle = parseCanonicalFrontmatter(raw).data.title;
    const leaf = slug.at(-1) ?? section;
    const parent = slug.at(-2) ?? '';

    title = titleForSiblingPage(leaf, parent, parsedTitle || title);
  }

  // A tab is a part of its page, so the page gives the title and ends the breadcrumbs.
  const pageSlug = pageTabs ? pageTabs.page.href.split('/').filter(Boolean) : slug;

  if (pageTabs) {
    title = pageTabs.page.title;
  }

  const breadcrumbs = pageSlug.map((segment, index) => ({
    name: slugToDisplayName(segment),
    href: `/${pageSlug.slice(0, index + 1).join('/')}`,
  }));

  return (
    <PageShell
      sidebar={
        nav.length > 0 && (
          <PageShellSidebar label={slugToDisplayName(section)}>
            <Sidebar nodes={nav} currentPath={pageTabs?.page.href ?? currentPath} />
          </PageShellSidebar>
        )
      }
      aside={<TableOfContents contentSelector=".PageShell__content" />}
    >
      <PageIntro title={title} breadcrumbs={breadcrumbs} />
      {pageTabs && <PageTabs tabs={pageTabs.tabs} currentPath={currentPath} />}
      {children}
    </PageShell>
  );
};

export default DocsSlugLayout;
