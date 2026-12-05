import { routes } from '@local/domains/routing/routes';
import { type DesignOverview, type DesignOverviewItem, type DesignOverviewSection } from '../types';

const TITLE = 'Design';
const DESCRIPTION = 'Take a look at the basic settings of the design system.';
const DESIGN_ROUTE = routes.design;
const GLOBAL_TOKENS_ROUTE = `${DESIGN_ROUTE}/global-tokens`;

// The tiles at the top of the page, above the sections.
const RESOURCES: DesignOverviewItem[] = [
  {
    title: 'Figma UI Kit',
    picture: 'figma-ui-kit',
    description:
      'Explore the Figma UI Kit and its ready-to-use components, styles, and design assets for product design.',
  },
  {
    title: 'Templates',
    picture: 'templates',
    description: 'Browse ready-made layouts built with Spirit components and patterns for faster, consistent design.',
  },
];

const SECTIONS: DesignOverviewSection[] = [
  {
    id: 'design',
    title: 'Design',
    description:
      'Core visual foundations that shape the look and feel of Alma Career products and create a consistent design language.',
    cards: [
      {
        title: 'Theme Tokens',
        picture: 'theme-tokens',
        description:
          'Explore semantic color tokens that connect foundational values with consistent roles across themes and components.',
        href: `${DESIGN_ROUTE}/colors/theme-tokens`,
      },
      {
        title: 'Typography',
        picture: 'typography',
        description: 'Discover the typographic styles and hierarchy used across product interfaces.',
        href: `${GLOBAL_TOKENS_ROUTE}/typography`,
      },
      {
        title: 'Accessibility',
        picture: 'accessibility',
        description:
          'Discover accessibility guidelines and best practices that help create inclusive, usable experiences for everyone.',
      },
      {
        title: 'Themes',
        picture: 'themes',
        description:
          'Understand how visual themes adapt the design system to different brand identities and product contexts.',
        href: `${DESIGN_ROUTE}/colors/themes`,
      },
    ],
  },
  {
    id: 'global-tokens',
    title: 'Global Tokens',
    description:
      'Shared design values that bring consistency to layouts, visual properties, and component behaviour across products.',
    cards: [
      {
        title: 'Radius',
        picture: 'radius',
        description: 'Explore the corner rounding values that shape components and interface elements.',
        href: `${GLOBAL_TOKENS_ROUTE}/radius`,
      },
      {
        title: 'Border',
        picture: 'border',
        description: 'Explore border styles and their role in defining component boundaries and visual states.',
        href: `${GLOBAL_TOKENS_ROUTE}/border`,
      },
      {
        title: 'Spacing',
        picture: 'spacing',
        description: 'Understand the spacing scale and how it creates consistent relationships between elements.',
        href: `${GLOBAL_TOKENS_ROUTE}/spacing`,
      },
      {
        title: 'Breakpoint',
        picture: 'breakpoint',
        description: 'Understand the responsive breakpoints used to adapt interfaces to different screen sizes.',
        href: `${GLOBAL_TOKENS_ROUTE}/breakpoint`,
      },
      {
        title: 'Container',
        picture: 'container',
        description: 'Explore layout containers and their role in structuring and aligning content.',
        href: `${GLOBAL_TOKENS_ROUTE}/container`,
      },
      {
        title: 'Grid',
        picture: 'grid',
        description: 'Discover the grid structure used to organise and align content across layouts.',
        href: `${GLOBAL_TOKENS_ROUTE}/grid`,
      },
      {
        title: 'Elevation and Shadows',
        picture: 'elevation',
        description: 'Understand how elevation and shadows communicate depth and visual hierarchy.',
        href: `${GLOBAL_TOKENS_ROUTE}/elevation-and-shadows`,
      },
    ],
  },
  {
    id: 'icons-and-illustrations',
    title: 'Icons & Illustrations',
    description:
      'Visual assets that support communication, reinforce brand identity, and bring consistency to product interfaces.',
    tiles: [
      {
        title: 'Icons',
        picture: 'icons',
        description: 'Browse the icon library and guidelines for consistent use across product interfaces.',
        href: `${DESIGN_ROUTE}/icons`,
      },
      {
        title: 'Illustrations',
        picture: 'illustrations',
        description:
          'Explore the illustration library and guidelines for using visuals across different product contexts.',
        href: `${DESIGN_ROUTE}/illustrations`,
      },
    ],
  },
  {
    id: 'guidelines',
    title: 'Guidelines',
    description: 'Shared rules and decision guides that help teams apply the design system consistently.',
    cards: [
      {
        title: 'Box, Tile, or Card',
        picture: 'box-tile-or-card',
        description: 'Follow a decision tree to choose the right container for a part of a page based on its content.',
        href: `${DESIGN_ROUTE}/decision-trees/box-tile-or-card`,
      },
      {
        title: 'Rules and Principles',
        picture: 'rules-and-principles',
        description:
          'Discover the principles for using, extending, and contributing to the design system in a consistent way.',
        href: `${DESIGN_ROUTE}/rules-and-principles`,
      },
      {
        title: 'Visual Hierarchy',
        picture: 'visual-hierarchy',
        description:
          'Understand the four levels of importance, from primary actions to the background, that guide attention.',
        href: `${DESIGN_ROUTE}/visual-hierarchy`,
      },
    ],
  },
];

export const fetchDesignOverview = (): DesignOverview => ({
  title: TITLE,
  description: DESCRIPTION,
  resources: RESOURCES,
  sections: SECTIONS,
});
