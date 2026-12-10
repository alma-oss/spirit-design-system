'use client';

import { componentSegments } from '@local/domains/routing/routes';
import { TabNavigation } from '@local/ui/TabNavigation';
import { useSelectedLayoutSegment } from 'next/navigation';
import { type ReactNode } from 'react';

export interface TabItem {
  href: string;
  label: ReactNode;
  segment: string;
}

interface ComponentTabNavigationItemsProps {
  items: TabItem[];
}

const viewSegments = Object.values(componentSegments).filter((segment) => segment !== componentSegments.guidelines);

const ComponentTabNavigationItems = ({ items }: ComponentTabNavigationItemsProps) => {
  const selectedSegment = useSelectedLayoutSegment('views') || '';
  const selectedNav = viewSegments.includes(selectedSegment) ? selectedSegment : componentSegments.guidelines;

  return (
    <TabNavigation
      label="Component documentation"
      items={items.map(({ href, label, segment }) => ({ href, label, isSelected: selectedNav === segment }))}
    />
  );
};

export default ComponentTabNavigationItems;
