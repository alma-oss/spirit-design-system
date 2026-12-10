'use client';

import { Box } from '@alma-oss/spirit-web-react';
import { isCurrentPath } from '@local/domains/routing/navPath';
import { TabNavigation } from '@local/ui/TabNavigation';
import type { PageTabs as PageTabsData } from '../sectionNavLayout';

interface PageTabsProps {
  tabs: PageTabsData['tabs'];
  currentPath: string;
}

// The pages of one topic as tabs, like the tabs of a component's documentation.
const PageTabs = ({ tabs, currentPath }: PageTabsProps) => (
  <Box marginBottom="space-1000">
    <TabNavigation
      label="Page"
      items={tabs.map(({ title, href }) => ({ href, label: title, isSelected: isCurrentPath(href, currentPath) }))}
    />
  </Box>
);

export default PageTabs;
