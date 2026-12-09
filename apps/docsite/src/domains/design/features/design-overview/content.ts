import { routes } from '@local/domains/routing/routes';

// All the texts of the Design page in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is. The FAQ, the call to action and the footer share their texts
// with the homepage.

const GLOBAL_TOKENS_ROUTE = `${routes.design}/global-tokens`;

export const hero = {
  label: 'Spirit Design System',
  // The title has two lines. The first one stays, the last word of the second one is retyped again and again.
  title: {
    start: 'Built with purpose,',
    lead: 'designed for',
    words: ['impact', 'people', 'simplicity', 'scale'],
  },
  description:
    'Spirit gives designers and developers the same components, tokens and guidelines. Design in Figma, build in HTML or React, and give it the colors of your brand.',
  primaryAction: { label: 'Button', href: '#' },
  secondaryAction: { label: 'Button', href: '#' },
  stats: [
    { value: '5', label: 'let v plném provozu' },
    { value: '400+', label: 'customizovatelných variables' },
    { value: '70+', label: 'battle-tested components' },
    { value: '500+', label: 'icons and illustrations' },
  ],
};

export const foundations = {
  // The first part of the title is lighter, the second one carries the message.
  title: {
    lead: 'Než začnete skládat obrazovky, potřebujete společný slovník.',
    rest: 'Foundations definují základní vlastnosti rozhraní tak, aby se chovaly stejně v návrhu i v produkci.',
  },
  items: [
    {
      title: 'Colors',
      href: `${routes.design}/colors/theme-tokens`,
      description:
        'Sémantické tokeny pro texty, povrchy, stavy a interakce. Změna motivu nebo brandu nevyžaduje přepisování jednotlivých prvků.',
    },
    {
      title: 'Typography',
      href: `${GLOBAL_TOKENS_ROUTE}/typography`,
      description:
        'Typografická stupnice a styly pro čitelné rozhraní napříč zařízeními. Jasná hierarchie bez odhadování velikostí a řádkování.',
    },
    {
      title: 'Visual Assets',
      href: '/icons',
      description:
        'Sada rozestupů a mřížek pro skládání stránek. Udržuje stejný rytmus rozhraní bez ručního odměřování pixelů.',
    },
    {
      title: 'Tokens',
      href: `${routes.design}/colors/theme-tokens`,
      description: 'Jednotná sada ikon a vizuálních prvků připravená k přímému použití v knihovnách i repozitářích.',
    },
  ],
};

export const globalTokens = {
  title: 'Global Tokens',
  description:
    'Shared design values that bring consistency to layouts, visual properties, and component behaviour across products.',
  // Temporary pictures in `public/design-overview`, until the final ones are drawn.
  items: [
    { title: 'Radius', picture: 'radius', href: `${GLOBAL_TOKENS_ROUTE}/radius` },
    { title: 'Border', picture: 'border', href: `${GLOBAL_TOKENS_ROUTE}/border` },
    { title: 'Spacing', picture: 'spacing', href: `${GLOBAL_TOKENS_ROUTE}/spacing` },
    { title: 'Breakpoint', picture: 'breakpoint', href: `${GLOBAL_TOKENS_ROUTE}/breakpoint` },
    { title: 'Container', picture: 'container', href: `${GLOBAL_TOKENS_ROUTE}/container` },
    { title: 'Grid', picture: 'grid', href: `${GLOBAL_TOKENS_ROUTE}/grid` },
    { title: 'Shadows', picture: 'elevation', href: `${GLOBAL_TOKENS_ROUTE}/elevation-and-shadows` },
  ],
};

const feature = {
  eyebrow: 'Přístupnost',
  title: 'Přirozeně přístupné pro každého.',
  description:
    'Sémantické tokeny pro texty, povrchy, stavy a interakce. Změna motivu nebo brandu nevyžaduje přepisování jednotlivých prvků.',
  points: ['Prověřeno UX odborníky', 'Prověřeno UX odborníky', 'Prověřeno UX odborníky'],
};

// Rows with a picture and a text. Every next row turns the sides around. The color tints the eyebrow and the points.
export const features = [
  { ...feature, color: '#2e8172' },
  { ...feature, color: '#cf6633' },
  { ...feature, color: '#2658a0' },
];
