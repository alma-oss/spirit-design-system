'use client';

import { Navigation, NavigationAction, NavigationItem, ScrollView } from '@alma-oss/spirit-web-react';
import { isCurrentPath } from '@local/domains/routing/navPath';
import NextLink from 'next/link';
import type { PageTabs as PageTabsData } from '../sectionNavLayout';

interface PageTabsProps {
  tabs: PageTabsData['tabs'];
  currentPath: string;
}

// The pages of one topic as tabs, like the tabs of a component's documentation. Every tab is a page with its own URL.
const PageTabs = ({ tabs, currentPath }: PageTabsProps) => (
  <div className="d-grid mb-1000">
    <ScrollView direction="horizontal" isScrollbarDisabled>
      <Navigation aria-label="Page" UNSAFE_style={{ whiteSpace: 'nowrap' }}>
        {tabs.map((tab) => {
          const selected = isCurrentPath(tab.href, currentPath);

          return (
            <NavigationItem key={tab.href}>
              <NavigationAction
                elementType={NextLink}
                href={tab.href}
                isSelected={selected}
                {...(selected ? { 'aria-current': 'page' as const } : {})}
              >
                {tab.title}
              </NavigationAction>
            </NavigationItem>
          );
        })}
      </Navigation>
    </ScrollView>
  </div>
);

export default PageTabs;
