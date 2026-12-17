import { getComponentSpecTabPath } from '@local/domains/components/repositories/componentSpecsRepository';
import { isValidComponentSlug } from '@local/domains/components/utils/componentSlug';
import CanonicalMarkdown from '@local/domains/content/CanonicalMarkdown';
import { notFound } from 'next/navigation';

interface GuidelinesPageProps {
  params: Promise<{ component: string }>;
}

const GuidelinesPage = async ({ params }: GuidelinesPageProps) => {
  const { component } = await params;

  if (!isValidComponentSlug(component)) {
    notFound();
  }

  const filePath = getComponentSpecTabPath(component, 'guidelines');

  if (!filePath) {
    notFound();
  }

  return <CanonicalMarkdown asBlocks isCanonical filePath={filePath} />;
};

export default GuidelinesPage;
