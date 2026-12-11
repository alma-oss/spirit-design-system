export interface HeaderIconLink {
  /** Spirit icon name. */
  icon: string;
  /** Accessible name. Do not repeat the role (no "link"). */
  label: string;
  href: string;
}

export interface HeaderIconLinkSource {
  figmaUrl?: string;
}

/**
 * Icon links shown in the component header. Add GitHub or Storybook here when they get an icon link.
 * Figma is listed only for a component with its own Figma page; the generic file URL stays in the page actions.
 *
 * @param source
 */
export const getComponentHeaderIconLinks = (source?: HeaderIconLinkSource | null): HeaderIconLink[] => [
  ...(source?.figmaUrl ? [{ icon: 'link', label: 'Open in Figma', href: source.figmaUrl }] : []),
];
