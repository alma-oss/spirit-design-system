import { readFile } from 'fs/promises';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { getComponentSpecTabPath } from '@local/domains/components/repositories/componentSpecsRepository';
import { WebPreview } from '@local/domains/components/ui/WebPreview';
import { compilePreview } from '@local/domains/components/utils/compilePreview';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import { guardMissingModule } from '@local/domains/components/utils/guardMissingModule';
import { notFound } from 'next/navigation';
import React from 'react';

interface WebPreviewTabProps {
  params: Promise<{ component: string }>;
}

const { error: logError } = console;

const WebPreviewTabPage = async ({ params }: WebPreviewTabProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const previewPath = getComponentSpecTabPath(component, 'web-preview');

  if (!previewPath) {
    notFound();
  }

  try {
    const source = await readFile(previewPath, 'utf-8');
    const html = compilePreview(source);

    return (
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.CONTENT}>
        <WebPreview html={html} />
      </ComponentsBand>
    );
  } catch (error) {
    guardMissingModule(error);

    logError(`[ComponentView] Failed to load Web Preview for "${component}":`, error);

    throw error;
  }
};

export default WebPreviewTabPage;
