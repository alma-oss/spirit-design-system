import { ComponentHeader } from '@local/domains/components/features/component-detail';
import { ComponentPlayground, getComponentPlayground } from '@local/domains/components/features/component-playground';
import { getComponentMetadata } from '@local/domains/components/repositories/componentMetadataRepository';
import { getComponentSpec } from '@local/domains/components/repositories/componentSpecsRepository';
import { ComponentTabNavigation } from '@local/domains/components/ui/ComponentTabNavigation';
import { getComponentPageLinks } from '@local/domains/components/ui/PageActions';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import { notFound } from 'next/navigation';
import { type ReactNode } from 'react';

interface ComponentViewsLayoutProps {
  views: ReactNode;
  params: Promise<{ component: string }>;
}

const ComponentViewsLayout = async ({ views, params }: ComponentViewsLayoutProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const spec = getComponentSpec(component);

  if (!spec) {
    notFound();
  }

  const [metadata, playground] = await Promise.all([
    getComponentMetadata(component),
    getComponentPlayground(component),
  ]);

  const webOnly = !spec.tabs.some(({ id }) => id === 'react');
  const links = getComponentPageLinks(component, { ...metadata, figmaUrl: spec.figmaUrl, webOnly });

  return (
    <>
      <ComponentHeader
        description={spec.description}
        isExperimental={spec.isExperimental}
        platforms={spec.platforms}
        links={links}
      >
        {playground && <ComponentPlayground {...playground} />}
      </ComponentHeader>
      <ComponentTabNavigation component={component} tabs={spec.tabs.map(({ id }) => id)} />
      {views}
    </>
  );
};

export default ComponentViewsLayout;
