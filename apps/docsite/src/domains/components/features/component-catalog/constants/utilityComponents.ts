// Components that have no look of their own: they lay out other content or add a behaviour to it.
// Their cards are drawn on the page background with a thin border, so they stand apart from the visual components.
export const UTILITY_COMPONENTS = new Set([
  'Box',
  'Collapse',
  'Container',
  'Flex',
  'Grid',
  'Matrix',
  'ScrollView',
  'Section',
  'Stack',
  'Truncate',
]);

export const isUtilityComponent = (component: string): boolean => UTILITY_COMPONENTS.has(component);
