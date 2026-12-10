import { Navigation, NavigationAction, NavigationItem, ScrollView } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { type ReactNode } from 'react';

export interface TabNavigationItem {
  href: string;
  label: ReactNode;
  isSelected: boolean;
}

interface TabNavigationProps {
  /** Accessible name of the navigation. */
  label: string;
  items: TabNavigationItem[];
}

// Links styled as tabs. Every tab is a page with its own URL, and the caller decides which one is selected.
// The tabs stay on one line and scroll when they do not fit.
const TabNavigation = ({ label, items }: TabNavigationProps) => (
  <div className="d-grid text-wrap-nowrap">
    <ScrollView direction="horizontal" isScrollbarDisabled>
      <Navigation aria-label={label}>
        {items.map((item) => (
          <NavigationItem key={item.href}>
            <NavigationAction
              elementType={NextLink}
              href={item.href}
              isSelected={item.isSelected}
              {...{ 'aria-current': item.isSelected ? 'page' : undefined }}
            >
              {item.label}
            </NavigationAction>
          </NavigationItem>
        ))}
      </Navigation>
    </ScrollView>
  </div>
);

export default TabNavigation;
