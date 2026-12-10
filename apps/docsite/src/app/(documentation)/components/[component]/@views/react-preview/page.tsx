import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { ComponentAnatomy, loadAnatomy } from '@local/domains/components/features/component-anatomy';
import { isComponentTabHidden } from '@local/domains/components/repositories/componentDocsRepository';
import { getComponentViewsAvailability } from '@local/domains/components/repositories/componentsRepository';
import { isValidComponentSlug, slugToComponentName } from '@local/domains/components/utils/componentSlug';
import { guardMissingModule } from '@local/domains/components/utils/guardMissingModule';
import { componentSegments } from '@local/domains/routing/routes';
import { notFound } from 'next/navigation';
import React from 'react';

interface ReactPreviewTabProps {
  params: Promise<{ component: string }>;
}

const { error: logError } = console;

const ReactPreviewTabPage = async ({ params }: ReactPreviewTabProps) => {
  const { component } = await params;

  if (
    !isValidComponentSlug(component) ||
    !getComponentViewsAvailability(component).reactPreview ||
    (await isComponentTabHidden(component, componentSegments.reactPreview))
  ) {
    notFound();
  }

  const componentName = slugToComponentName(component);

  try {
    const { default: Preview } = await import(`@alma-oss/spirit-web-react/components/${componentName}/preview`);
    const anatomy = await loadAnatomy(componentName);

    return (
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.CONTENT}>
        {anatomy && (
          <ComponentAnatomy definition={anatomy.definition} label={anatomy.label}>
            {anatomy.example}
          </ComponentAnatomy>
        )}
        <Preview />
      </ComponentsBand>
    );
  } catch (error) {
    guardMissingModule(error);

    logError(`[ComponentView] Failed to load React Preview for "${component}":`, error);

    throw error;
  }
};

export default ReactPreviewTabPage;
