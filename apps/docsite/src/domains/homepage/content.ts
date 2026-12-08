// All the texts of the homepage in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is.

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
};

export const products = {
  title: 'Powering products used by 100,000+ people daily.',
  // The two views that switch in the preview.
  views: [
    {
      title: 'Jobs.cz',
      image: 'jobs-cz.jpg',
      description:
        'Jobs.cz je komplexní pracovní portál s pokročilými funkcemi pro hledání práce, správu životopisu a personalizované pracovní nabídky.',
    },
    {
      title: 'Práce.cz',
      image: 'prace-cz.jpg',
      description:
        'Práce.cz je jeden z klíčových pracovních portálů Alma Career s dlouhodobě stabilní uživatelskou základnou.',
    },
  ],
  // Six logos. An item without a file shows a gray placeholder.
  logos: [
    { name: 'Alma Career', file: 'alma-career.svg' },
    { name: 'Jobs.cz', file: 'jobs-cz.svg' },
    { name: 'Práce.cz', file: 'prace-cz.svg' },
    { name: 'CVonline.lt', file: 'cvonline.svg' },
    { name: 'Seduo', file: 'seduo.svg' },
    { name: 'Logo', file: null },
  ] as { name: string; file: string | null }[],
};

const sectionDescription =
  'Sdílená knihovna komponent, tokenů a layoutů pro produkty, které vyvíjí více týmů najednou. Navrženo pro přímou návaznost mezi Figmou, kódem a AI nástroji.';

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
  action: { label: 'View Design', href: '/components' },
  tiles: [tile, tile, tile, tile, tile],
};

const detail = {
  title: 'Who can use Spirit?',
  description:
    'Any team building an Alma Career product. The code is open source on GitHub, so anyone can explore how it’s built.',
};

export const details = {
  title: 'Na detailech záleží',
  description: 'Dbáme na detaily, bez ohledu na to, jak malé jsou.',
  items: [detail, detail, detail, detail],
};

export const blog = {
  title: 'Komunitní akce a novinky ze Spiritu',
  // The category is a future section of the blog. The posts lead nowhere for now.
  posts: [
    {
      category: 'BRAINSTORMING',
      color: '#2e8172',
      href: '#',
      title: 'Co čekat od nové verze?',
      description: 'Zavedení emailových šablon, specifických tokenů a podpora více velikostí pro komponenty.',
    },
    {
      category: 'TEAM LIFE',
      color: '#cf6633',
      href: '#',
      title: 'Jirka a Michal doručili',
      description: 'Gratulujeme oběma tatínkům k novým přírůstkům do rodiny.',
    },
    {
      category: 'COMPONENTS',
      color: '#3372cf',
      href: '#',
      title: 'Nová komponenta: Control Button',
      description: 'Jak funguje, co řeší a jak vypadá se dozvíte v playgroundu dokumentace.',
    },
  ],
};

export const faq = {
  title: 'Často kladené otázky',
  items: [
    {
      question: 'Who can use Spirit?',
      answer:
        'Any team building an Alma Career product. The code is open source on GitHub, so anyone can explore how it’s built.',
    },
    {
      question: 'Does Spirit replace our product’s own design system?',
      answer:
        'No, it’s the layer underneath. Spirit is the shared core. Product systems like Jobs.cz or Seduo build on top of it with their own brand and product-specific components.',
    },
    {
      question: 'Can I detach a component and tweak it just for my product?',
      answer:
        'You can, but please don’t. A detached component stops getting updates and fixes. Tell us what you need instead. If it’s useful for you, it’s probably useful for others too.',
    },
    {
      question: 'Is Spirit accessible?',
      answer:
        'Accessibility is built into the components: keyboard navigation, focus states and screen reader support. Color contrast depends on your theme, so check it whenever you change tokens.',
    },
    {
      question: 'Something’s missing or broken. What now?',
      answer:
        'Open an issue on GitHub or ping us on Slack. Already fixed it yourself? Send a pull request, and every team gets the fix.',
    },
  ],
};

export const cta = {
  title: 'Zapni Spirit na svém produktu',
  description: 'Spojte se s námi a rádi vás provedeme celým procesem.',
  action: { label: 'Explore Documentation', href: '#' },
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
