import { readFile } from 'node:fs/promises';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { getComponentSpecTabPath } from '@local/domains/components/repositories/componentSpecsRepository';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import { guardMissingModule } from '@local/domains/components/utils/guardMissingModule';
import { compileCanonicalSource } from '@local/domains/content/compileCanonicalMdx';
import MarkdownContent from '@local/domains/content/ui/MarkdownContent';
import { componentBlockHeadingComponents } from '@local/mdx-components';
import { notFound } from 'next/navigation';

interface WebTabPageProps {
  params: Promise<{ component: string }>;
}

const { error: logError } = console;

const WebTabPage = async ({ params }: WebTabPageProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const readmePath = getComponentSpecTabPath(component, 'web');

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

    logError(`[ComponentView] Failed to load Web README for "${component}":`, error);

    throw error;
  }
};

export default WebTabPage;
