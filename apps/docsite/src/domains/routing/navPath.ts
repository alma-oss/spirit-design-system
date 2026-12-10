interface NavBranch {
  href: string;
  children?: NavBranch[];
}

export const isCurrentPath = (href: string, currentPath: string) => href === currentPath;

export const isActiveBranch = (href: string, currentPath: string) =>
  currentPath === href || currentPath.startsWith(`${href}/`);

export const containsPath = (node: NavBranch, currentPath: string): boolean =>
  isCurrentPath(node.href, currentPath) || (node.children ?? []).some((child) => containsPath(child, currentPath));

/**
 * Whether a group of the navigation is open. A group opens when it holds the current page.
 * A page that is not in the navigation opens the group by its URL instead.
 *
 * @param node
 * @param currentPath
 * @param isPathInNav Whether any item of the whole navigation is the current page.
 */
export const isOpenBranch = (node: NavBranch, currentPath: string, isPathInNav: boolean) =>
  isPathInNav ? containsPath(node, currentPath) : isActiveBranch(node.href, currentPath);
