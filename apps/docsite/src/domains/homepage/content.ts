// All the texts of the homepage in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is.

export const hero = {
  title: 'One system for all needs',
  description:
    'One design system. Five products. Endless possibilities. Spirit unites Alma Career products through shared components, tokens and rules.',
};

export const products = {
  title: 'Built for real-world use',
  description: 'Every day it powers products used by more than 100,000 people.',
  // The two views that switch in the preview.
  views: [
    {
      title: 'Jobs.cz',
      image: 'jobs-cz.jpg',
      description:
        'Jobs.cz is a comprehensive job portal with advanced features for job search, CV management and personalized job offers.',
    },
    {
      title: 'Práce.cz',
      image: 'prace-cz.jpg',
      description: 'Práce.cz is one of Alma Career’s key job portals, with a long-standing, stable user base.',
    },
  ],
  // Six logos. An item without a file would show a gray placeholder.
  logos: [
    { name: 'Alma Career', file: 'alma-career.svg' },
    { name: 'Jobs.cz', file: 'jobs-cz.svg' },
    { name: 'Práce.cz', file: 'prace-cz.svg' },
    { name: 'CVonline.lt', file: 'cvonline.svg' },
    { name: 'Seduo', file: 'seduo.svg' },
    { name: 'Teamio', file: 'teamio.svg' },
  ] as { name: string; file: string | null }[],
};

const sectionDescription =
  'A shared library of components, tokens and layouts for products built by many teams at once. Designed for a direct link between Figma, code and AI tools.';

const cardDescription = 'These rules and principles provide a shared foundation.';

// A tile of the bento grid. The first tile of a section is the tall one.
const tile = { title: 'Rules and Principles', description: cardDescription };

export const design = {
  title: 'Design consistently',
  description: sectionDescription,
  action: { label: 'View Design', href: '/design' },
  tiles: [tile, tile, tile, tile, tile],
};

export const develop = {
  title: 'Ship faster',
  description: sectionDescription,
  action: { label: 'View Development', href: '/development' },
  tiles: [tile, tile, tile, tile, tile],
};

// The quotes under the two sections. The texts and the people are placeholders.
export const designQuote = {
  text: 'With Spirit we design a new screen in an afternoon instead of a week.',
  name: 'Name Surname',
  role: 'Product Designer, Product name',
};

export const developQuote = {
  text: 'We shipped the whole redesign twice as fast and never argued about a button again.',
  name: 'Name Surname',
  role: 'Frontend Developer, Product name',
};

export const details = {
  title: 'How we think',
  description:
    'Spirit doesn’t grow to be bigger, but to be better. Every solution has to make sense, work in practice and bring value across products.',
  items: [
    {
      title: 'We use what works.',
      description: 'We only create new solutions when the existing ones aren’t enough.',
    },
    {
      title: 'Every token has its reason.',
      description: 'We only add what brings real value to the system.',
    },
    {
      title: 'A solid base, room for freedom.',
      description: 'We keep things consistent where it matters. Everywhere else, we leave room for creativity.',
    },
    {
      title: 'Accessible from the start.',
      description: 'We think of WCAG AA, keyboards and screen readers.',
    },
    {
      title: 'We test first, then release.',
      description: 'Every component goes through testing before it reaches production.',
    },
  ],
};

export const blog = {
  title: 'News and articles',
  // The category is a future section of the blog. The posts lead nowhere for now.
  posts: [
    {
      category: 'BRAINSTORMING',
      color: '#2e8172',
      href: '#',
      title: 'What to expect from the new version?',
      description: 'Email templates, specific tokens and support for more component sizes.',
    },
    {
      category: 'TEAM LIFE',
      color: '#cf6633',
      href: '#',
      title: 'Jirka and Michal delivered',
      description: 'Congratulations to both dads on their new family additions.',
    },
    {
      category: 'COMPONENTS',
      color: '#3372cf',
      href: '#',
      title: 'New component: Control Button',
      description: 'See how it works, what it solves and how it looks in the documentation playground.',
    },
  ],
};

export const faq = {
  title: 'FAQ',
  description: 'We’re always happy to answer any question.',
  // TODO: the link of the Slack support channel.
  action: { label: 'Ask on Slack', href: '#' },
  items: [
    {
      question: 'Who can use Spirit?',
      answer: 'Anyone. Spirit is an open-source design system that you can adapt to any brand with theme tokens.',
    },
    {
      question: 'Can I use Spirit with my own brand?',
      answer: 'Absolutely. Set your own colors, typography and shadows with theme tokens.',
    },
    {
      question: 'Is Spirit accessible?',
      answer:
        'Yes. It builds on WCAG AA and supports keyboards, focus states and screen readers. Always check the contrast when you change colors.',
    },
    {
      question: 'Does Spirit replace a product’s own design system?',
      answer: 'No. Spirit is the shared base on which product systems build their own brand and specific components.',
    },
    {
      question: 'What if something is missing or doesn’t work?',
      answer:
        'Report the problem on GitHub or Slack. Got a fix? Send a pull request and help make it available to every team.',
    },
  ],
};

export const cta = {
  title: 'Switch Spirit on in your product',
  description: 'Get in touch and we’ll gladly guide you through the whole process.',
  action: { label: 'Explore Documentation', href: '#' },
};

// The closing block of the components list: a call to ask for a component that is missing.
export const componentsCta = {
  title: 'Missing a component?',
  description: 'Tell us what you need on Slack. The best parts of Spirit started as someone’s request.',
  // TODO: the link of the Slack support channel.
  action: { label: 'Ask on Slack', href: '#' },
};

const link = { label: 'Link', href: '#' };

export const footer = {
  columns: [
    { title: 'Design', links: [link, link, link, link, link] },
    { title: 'Components', links: [link, link, link, link, link] },
    { title: 'Develop', links: [link, link, link, link, link] },
    {
      title: 'Community',
      links: [
        { label: 'Introduction', href: '#' },
        { label: 'Contribute', href: '#' },
        { label: 'Report an issue', href: '#' },
        { label: 'Slack channel', href: '#' },
      ],
    },
    { title: 'Community', links: [{ label: 'Back to top', href: '#top' }] },
  ],
};
