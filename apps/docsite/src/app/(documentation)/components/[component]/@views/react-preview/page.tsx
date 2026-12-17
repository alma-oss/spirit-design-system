import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { getComponentSpecTab } from '@local/domains/components/repositories/componentSpecsRepository';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import { guardMissingModule } from '@local/domains/components/utils/guardMissingModule';
import { notFound } from 'next/navigation';
import React from 'react';

interface ReactPreviewTabProps {
  params: Promise<{ component: string }>;
}

const { error: logError } = console;

const ReactPreviewTabPage = async ({ params }: ReactPreviewTabProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const source = getComponentSpecTab(component, 'react-preview');

  if (source?.kind !== 'react-preview') {
    notFound();
  }

  const componentName = source.component;

  try {
    const { default: Preview } = await import(`@alma-oss/spirit-web-react/components/${componentName}/preview`);

    return (
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.CONTENT}>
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
