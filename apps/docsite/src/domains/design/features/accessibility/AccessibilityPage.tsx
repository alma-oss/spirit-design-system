import { routes } from '@local/domains/routing/routes';
import { PageIntro, PageShell } from '@local/ui/PageShell';
import DesignSidebar from '../../ui/DesignSidebar';

const ACCESSIBILITY_ROUTE = `${routes.design}/accessibility`;
const TITLE = 'Accessibility';
// A placeholder until the section has its documentation.
const DESCRIPTION = 'Accessibility guidelines for design are coming soon.';

const AccessibilityPage = () => (
  <PageShell sidebar={<DesignSidebar currentPath={ACCESSIBILITY_ROUTE} />}>
    <PageIntro
      title={TITLE}
      description={DESCRIPTION}
      breadcrumbs={[
        { name: 'Design', href: routes.design },
        { name: TITLE, href: ACCESSIBILITY_ROUTE },
      ]}
    />
  </PageShell>
);

export default AccessibilityPage;
