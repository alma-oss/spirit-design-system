import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components';
import { ComponentAnatomy, loadAnatomy } from '@local/domains/components/features/component-anatomy';
import { resolveComponentTabFile } from '@local/domains/components/repositories/componentDocsRepository';
import { isValidComponentSlug, slugToComponentName } from '@local/domains/components/utils/componentSlug';
import CanonicalMarkdown from '@local/domains/content/CanonicalMarkdown';
import { notFound } from 'next/navigation';

interface DesignTabPageProps {
  params: Promise<{ component: string }>;
}

const DesignTabPage = async ({ params }: DesignTabPageProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const filePath = resolveComponentTabFile(component, 'design');

  if (!filePath) {
    notFound();
  }

  const anatomy = await loadAnatomy(slugToComponentName(component));

  return (
    <>
      {anatomy && (
        <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.CONTENT}>
          <ComponentAnatomy anatomy={anatomy} />
        </ComponentsBand>
      )}
      <CanonicalMarkdown asBlocks isCanonical filePath={filePath} missing="not-found" />
    </>
  );
};

export default DesignTabPage;
