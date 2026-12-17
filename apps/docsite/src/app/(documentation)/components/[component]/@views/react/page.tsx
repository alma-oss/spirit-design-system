import { readFile } from 'node:fs/promises';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { getComponentSpecTabPath } from '@local/domains/components/repositories/componentSpecsRepository';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import { guardMissingModule } from '@local/domains/components/utils/guardMissingModule';
import { compileCanonicalSource } from '@local/domains/content/compileCanonicalMdx';
import MarkdownContent from '@local/domains/content/ui/MarkdownContent';
import { componentBlockHeadingComponents } from '@local/mdx-components';
import { notFound } from 'next/navigation';

interface ReactTabProps {
  params: Promise<{ component: string }>;
}

const { error: logError } = console;

const ReactTabPage = async ({ params }: ReactTabProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const readmePath = getComponentSpecTabPath(component, 'react');

  if (!readmePath) {
    notFound();
  }

  try {
    const source = await readFile(readmePath, 'utf8');
    const { content } = await compileCanonicalSource(source, false, componentBlockHeadingComponents);

    return (
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.CONTENT}>
        <MarkdownContent>{content}</MarkdownContent>
      </ComponentsBand>
    );
  } catch (error) {
    guardMissingModule(error);

    logError(`[ComponentView] Failed to load React README for "${component}":`, error);

    throw error;
  }
};

export default ReactTabPage;
