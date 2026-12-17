import { ComponentHeader } from '@local/domains/components/features/component-detail';
import { ComponentPlayground, getComponentPlayground } from '@local/domains/components/features/component-playground';
import { getComponentDescription } from '@local/domains/components/repositories/componentDocsRepository';
import {
  fetchAllComponents,
  getComponentViewsAvailability,
} from '@local/domains/components/repositories/componentsRepository';
import { ComponentsSidebar } from '@local/domains/components/ui/ComponentsSidebar';
import { ComponentTabNavigation } from '@local/domains/components/ui/ComponentTabNavigation';
import { getComponentPageLinks } from '@local/domains/components/ui/PageActions';
import {
  componentDisplayName,
  componentNameToSlug,
  isValidComponentSlug,
} from '@local/domains/components/utils/componentSlug';
import { Footer } from '@local/domains/homepage/Sections';
import { routes } from '@local/domains/routing/routes';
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

  return (
    <>
      <div className="ComponentDetail">
        <ComponentsSidebar nodes={sidebarNodes} currentPath={`${routes.components}/${component}`} />
        <div className="ComponentDetail__main">
          <ComponentHeader description={description} links={getComponentPageLinks(component, playgroundFile)}>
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
          <div className="ComponentDetail__views">{views}</div>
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
