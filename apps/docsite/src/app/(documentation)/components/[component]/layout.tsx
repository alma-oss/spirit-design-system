import { ComponentHeader } from '@local/domains/components/features/component-detail';
import { ComponentPlayground, getComponentPlayground } from '@local/domains/components/features/component-playground';
import { getComponentDescription } from '@local/domains/components/repositories/componentDocsRepository';
import {
  fetchAllComponents,
  getComponentViewsAvailability,
} from '@local/domains/components/repositories/componentsRepository';
import { ComponentsSidebar } from '@local/domains/components/ui/ComponentsSidebar';
import { ComponentTableOfContents } from '@local/domains/components/ui/ComponentTableOfContents';
import { ComponentTabNavigation } from '@local/domains/components/ui/ComponentTabNavigation';
import {
  componentDisplayName,
  componentNameToSlug,
  isValidComponentSlug,
} from '@local/domains/components/utils/componentSlug';
import { Footer } from '@local/domains/homepage/Sections';
import { routes } from '@local/domains/routing/routes';
import { LayoutGrid } from '@local/ui/LayoutGrid';
import { notFound } from 'next/navigation';
import { type ReactNode } from 'react';
import '@local/domains/homepage/Homepage.scss';

interface ComponentViewsLayoutProps {
  views: ReactNode;
  params: Promise<{ component: string }>;
}

const ComponentViewsLayout = async ({ views, params }: ComponentViewsLayoutProps) => {
  const { component } = await params;

  if (
    !isValidComponentSlug(component) ||
    (!fetchAllComponents().map(componentNameToSlug).includes(component) &&
      !Object.values(getComponentViewsAvailability(component)).some(Boolean))
  ) {
    notFound();
  }

  const [description, playgroundFile] = await Promise.all([
    getComponentDescription(component),
    getComponentPlayground(component),
  ]);

  const sidebarNodes = fetchAllComponents()
    .map((name) => ({ title: componentDisplayName(name), href: routes.component(name) }))
    .sort((a, b) => a.title.localeCompare(b.title));
  const currentIndex = sidebarNodes.findIndex((node) => node.href === routes.component(component));
  const previousComponent = currentIndex > 0 ? sidebarNodes[currentIndex - 1] : undefined;
  const nextComponent = currentIndex >= 0 ? sidebarNodes[currentIndex + 1] : undefined;

  return (
    <>
      <div className="ComponentDetail">
        <ComponentsSidebar nodes={sidebarNodes} currentPath={`${routes.components}/${component}`} />
        <div className="ComponentDetail__main">
          <LayoutGrid />
          <ComponentHeader description={description} previous={previousComponent} next={nextComponent}>
            {playgroundFile && (
              <ComponentPlayground
                component={playgroundFile.component}
                controls={playgroundFile.controls}
                storybookUrl={playgroundFile.storybookUrl}
                figmaUrl={playgroundFile.figmaUrl}
              />
            )}
          </ComponentHeader>
          <ComponentTabNavigation component={component} hiddenTabs={playgroundFile?.hiddenTabs} />
          <div className="ComponentDetail__views">
            <div className="ComponentDetail__content">{views}</div>
            <ComponentTableOfContents />
          </div>
        </div>
      </div>
      {/* The footer of the homepage. Its wrapper hides the shared footer of the docsite. */}
      <div className="Homepage">
        <Footer />
      </div>
    </>
  );
};

export default ComponentViewsLayout;
