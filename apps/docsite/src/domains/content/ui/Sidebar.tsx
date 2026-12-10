'use client';

import { Collapse, Icon, Navigation, NavigationAction, NavigationItem } from '@alma-oss/spirit-web-react';
import { isActiveBranch, isCurrentPath } from '@local/domains/routing/navPath';
import NextLink from 'next/link';
import React from 'react';
import type { NavNode } from '../contentNavigation';

interface DocsSidebarProps {
  nodes: NavNode[];
  currentPath: string;
}

const containsPath = (node: NavNode, currentPath: string): boolean =>
  isCurrentPath(node.href, currentPath) || (node.children ?? []).some((child) => containsPath(child, currentPath));

interface SidebarItemProps {
  node: NavNode;
  currentPath: string;
  /** Whether the current page is in the navigation. Then a group opens when it holds the page, else by its URL. */
  isPathInNav: boolean;
  /** Only the first level shows an icon. */
  isFirstLevel?: boolean;
}

const SidebarItem = ({ node, currentPath, isPathInNav, isFirstLevel = false }: SidebarItemProps) => {
  const selected = isCurrentPath(node.href, currentPath);
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isOpen =
    hasChildren && (isPathInNav ? containsPath(node, currentPath) : isActiveBranch(node.href, currentPath));

  return (
    <NavigationItem>
      <NavigationAction
        elementType={NextLink}
        href={node.target ?? node.href}
        isSelected={selected}
        startSlot={isFirstLevel && node.icon ? <Icon name={node.icon} /> : undefined}
        {...(selected ? { 'aria-current': 'page' as const } : {})}
        endSlot={hasChildren ? <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} /> : undefined}
      >
        {node.title}
      </NavigationAction>
      {hasChildren && node.children && (
        <Collapse id={`docs-sidebar${node.href.replaceAll('/', '-')}`} isOpen={isOpen}>
          <ul>
            {node.children.map((child) => (
              <SidebarItem key={child.href} node={child} currentPath={currentPath} isPathInNav={isPathInNav} />
            ))}
          </ul>
        </Collapse>
      )}
    </NavigationItem>
  );
};

const Sidebar = ({ nodes, currentPath }: DocsSidebarProps) => {
  const isPathInNav = nodes.some((node) => containsPath(node, currentPath));

  return (
    <Navigation aria-label="Section" direction="vertical">
      {nodes.map((node) => (
        <SidebarItem key={node.href} node={node} currentPath={currentPath} isPathInNav={isPathInNav} isFirstLevel />
      ))}
    </Navigation>
  );
};

export default Sidebar;
