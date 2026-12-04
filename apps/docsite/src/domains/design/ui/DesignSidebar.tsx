import { listSectionNav } from '@local/domains/content/contentNavigation';
import Sidebar from '@local/domains/content/ui/Sidebar';
import { PageShellSidebar } from '@local/ui/PageShell';

const SECTION = 'design';

interface DesignSidebarProps {
  /** The path of the page the sidebar is on, which is marked as current. */
  currentPath: string;
}

// The navigation of the Design section for the pages that are not rendered from a Markdown Page.
const DesignSidebar = async ({ currentPath }: DesignSidebarProps) => {
  const nav = await listSectionNav(SECTION);

  return (
    <PageShellSidebar label="Design">
      <Sidebar nodes={nav} currentPath={currentPath} />
    </PageShellSidebar>
  );
};

export default DesignSidebar;
