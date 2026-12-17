// All the texts of the homepage in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is.

export const hero = {
  // The title has two lines. The first one stays, the last word of the second one is retyped again and again.
  title: {
    start: 'Built with purpose,',
    lead: 'designed for',
    words: ['impact', 'people', 'simplicity', 'scale'],
  },
  description:
    'Jeden design systém. Pět produktů. Nekonečno možností. Spirit sjednocuje produkty Alma Career pomocí sdílených komponent, tokenů a pravidel.',
  primaryAction: { label: 'Button', href: '#' },
  secondaryAction: { label: 'Button', href: '#' },
};

export const products = {
  title: 'Navržený pro skutečný provoz',
  description: 'Každý den slouží produktům, které používá přes 100 000 lidí.',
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

export const details = {
  title: 'Jak přemýšlíme',
  description:
    'Spirit nevzniká proto, aby byl větší, ale lepší. Každé řešení musí mít smysl, fungovat v praxi a přinášet hodnotu napříč produkty.',
  items: [
    {
      title: 'Využíváme, co funguje.',
      description: 'Nová řešení tvoříme jen tehdy, když ta stávající nestačí.',
    },
    {
      title: 'Každý token má svůj důvod.',
      description: 'Do systému přidáváme jen to, co přináší skutečnou hodnotu.',
    },
    {
      title: 'Pevný základ, prostor pro volnost.',
      description: 'Držíme konzistenci tam, kde je důležitá. Jinde necháváme prostor kreativitě.',
    },
    {
      title: 'Přístupnost od začátku.',
      description: 'Myslíme na WCAG AA, klávesnici i čtečky obrazovky.',
    },
    {
      title: 'Nejdřív ověřujeme, potom vydáváme.',
      description: 'Každá komponenta prochází testováním, než se dostane do produkce.',
    },
  ],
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
  title: 'FAQ',
  description: 'Každý dotaz vždy rádi zodpovíme.',
  // TODO: the link of the Slack support channel.
  action: { label: 'Zeptat se na Slacku', href: '#' },
  items: [
    {
      question: 'Kdo může Spirit používat?',
      answer:
        'Kdokoliv. Spirit je open-source design systém, který díky tematickým tokenům přizpůsobíš jakékoliv značce.',
    },
    {
      question: 'Můžu Spirit použít s vlastní značkou?',
      answer: 'Rozhodně. Vlastní barvy, typografie i stíny nastavíš pomocí tematických tokenů.',
    },
    {
      question: 'Je Spirit přístupný?',
      answer:
        'Ano. Staví na WCAG AA a podporuje klávesnici, focus stavy i čtečky obrazovky. Při úpravě barev vždy ověř jejich kontrast.',
    },
    {
      question: 'Nahrazuje Spirit vlastní design systém produktu?',
      answer:
        'Ne. Spirit tvoří společný základ, na kterém produktové systémy staví vlastní značku a specifické komponenty.',
    },
    {
      question: 'Co když něco chybí nebo nefunguje?',
      answer:
        'Nahlas problém na GitHubu nebo ve Slacku. Máš řešení? Pošli pull request a pomoz ho zpřístupnit všem týmům.',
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
