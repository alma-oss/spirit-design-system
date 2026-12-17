import { getComponentSpecTabPath } from '@local/domains/components/repositories/componentSpecsRepository';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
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

  const filePath = getComponentSpecTabPath(component, 'design');

  if (!filePath) {
    notFound();
  }

  return <CanonicalMarkdown asBlocks isCanonical filePath={filePath} missing="not-found" />;
};

export default DesignTabPage;
