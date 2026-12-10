import { routes } from '@local/domains/routing/routes';

// All the texts of the Design page in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is. The FAQ, the call to action and the footer share their texts
// with the homepage.

const GLOBAL_TOKENS_ROUTE = `${routes.design}/global-tokens`;

export const hero = {
  // The title has two lines. The first one stays, the last word of the second one is retyped again and again.
  title: {
    start: 'Built with purpose,',
    lead: 'designed for',
    words: ['impact', 'people', 'simplicity', 'scale'],
  },
  description:
    'Foundations, tokens and rules that all of Spirit is built on. Thought through once, ready to use everywhere.',
  primaryAction: { label: 'Button', href: '#' },
  secondaryAction: { label: 'Button', href: '#' },
  stats: [
    { value: '430+', label: 'design tokens' },
    { value: '75+', label: 'precise components' },
    { value: '40+', label: 'design templates' },
    { value: '5', label: 'years of iteration and growth' },
  ],
};

export const foundations = {
  title: 'Foundations',
  description: 'They define the visual base and the principles behind how the interface looks.',
  items: [
    {
      title: 'Colors',
      href: `${routes.design}/colors/primitives`,
      description: 'A well-thought-out color system that keeps things visually consistent and meets WCAG AA.',
    },
    {
      title: 'Tokens',
      href: `${routes.design}/colors/theme-tokens`,
      description: 'The base that holds the system together. Flexible tokens keep things consistent across brands.',
    },
    {
      title: 'Typography',
      href: `${GLOBAL_TOKENS_ROUTE}/typography`,
      description: 'A considered type scale for every kind of content. From bold headings to the smallest labels.',
    },
    {
      title: 'Visual Assets',
      href: '/icons',
      description: 'One set of icons and illustrations across products. Ready for design and code, and easy to scale.',
    },
  ],
};

export const globalTokens = {
  title: 'Global Tokens',
  description: 'They unify technical values and behavior across products.',
  // Temporary pictures in `public/design-overview`, until the final ones are drawn.
  items: [
    { title: 'Radius', picture: 'radius', href: `${GLOBAL_TOKENS_ROUTE}/radius` },
    { title: 'Border', picture: 'border', href: `${GLOBAL_TOKENS_ROUTE}/border` },
    { title: 'Spacing', picture: 'spacing', href: `${GLOBAL_TOKENS_ROUTE}/spacing` },
    { title: 'Breakpoint', picture: 'breakpoint', href: `${GLOBAL_TOKENS_ROUTE}/breakpoint` },
    { title: 'Container', picture: 'container', href: `${GLOBAL_TOKENS_ROUTE}/container` },
    // There is no Section page among the global tokens yet, so the tile opens the Section component.
    { title: 'Section', picture: 'section', href: `${routes.components}/section` },
    { title: 'Grid', picture: 'grid', href: `${GLOBAL_TOKENS_ROUTE}/grid` },
    { title: 'Shadows', picture: 'elevation', href: `${GLOBAL_TOKENS_ROUTE}/elevation-and-shadows` },
  ],
};

// Rows with a picture and a text. Every next row turns the sides around. The color tints the eyebrow and the points.
export const features = [
  {
    eyebrow: 'Accessibility',
    title: 'Easy to use for everyone',
    description:
      'Accessibility isn’t something we leave for the end. It’s been in Spirit’s DNA since the very first sketch. Colors meet WCAG AA, and components fully support keyboard control, visible focus and screen readers.',
    points: [
      'WCAG AA contrast',
      'Large enough target areas',
      'Keyboard control and visible focus',
      'Screen reader support',
    ],
    color: '#2e8172',
  },
  {
    eyebrow: 'Creativity',
    title: 'Your brand is welcome',
    description:
      'Spirit adapts to your brand, not the other way around. Theme tokens drive colors, typography, shadows and gradients. Need four shades, or fifteen? Set up your own palette and Spirit makes sure everything stays consistent.',
    points: [
      'Custom typography and colors',
      'Adjustable component look',
      'Gradients and customization support',
      'Proven on five brands',
    ],
    color: '#cf6633',
  },
  {
    eyebrow: 'Templates',
    title: 'Don’t draw the same thing twice',
    description:
      'A lot has already been figured out, designed and tested in real use. We have templates for common compositions and design blocks. Browse ready-made solutions, get inspired and start where others are only just getting going.',
    points: ['40+ patterns and templates', 'UX proven in real products', 'Continuous development'],
    color: '#2658a0',
  },
];

// The questions of this page. The heading of the section is shared with the homepage.
export const faqItems = [
  {
    question: 'Can I use my own font?',
    answer:
      'Sure! Spirit is ready for custom typography. Set the font family, sizes, weights and line height with tokens and let them flow through the whole system.',
  },
  {
    question: 'How do I propose a new component?',
    answer:
      'Got an idea for something Spirit is missing? Reach out to us on GitHub. If it makes sense for more products, we’ll gladly talk it through and take it further together.',
  },
];
