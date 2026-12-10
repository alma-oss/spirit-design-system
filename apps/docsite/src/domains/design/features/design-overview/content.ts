import { routes } from '@local/domains/routing/routes';

// All the texts of the Design page in one place, in the order of the sections on the page.
// Rewrite them here, the layout stays as it is. The FAQ, the call to action and the footer share their texts
// with the homepage.

const GLOBAL_TOKENS_ROUTE = `${routes.design}/global-tokens`;

export const hero = {
  label: 'Design',
  // The title has two lines. The first one stays, the last word of the second one is retyped again and again.
  title: {
    start: 'Built with purpose,',
    lead: 'designed for',
    words: ['impact', 'people', 'simplicity', 'scale'],
  },
  description:
    'Každý detail má své místo a každé rozhodnutí svůj důvod. Foundations, tokeny a pravidla, na kterých stavíme celý Spirit. Jednou promyšlené, všude připravené k použití.',
  primaryAction: { label: 'Button', href: '#' },
  secondaryAction: { label: 'Button', href: '#' },
  stats: [
    { value: '430+', label: 'design tokenů' },
    { value: '75+', label: 'precizních komponent' },
    { value: '40+', label: 'designových šablon' },
    { value: '5', label: 'let iterací a rozvoje' },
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
      title: 'Barvy',
      href: `${routes.design}/colors/theme-tokens`,
      description:
        'Barvy, které vědí, co mají dělat. Sémantické tokeny pro texty, plochy, stavy i interakce. Samozřejmě s kontrastem podle WCAG AA.',
    },
    {
      title: 'Tokeny',
      href: `${routes.design}/colors/theme-tokens`,
      description:
        'Základ, který drží všechno pohromadě. Globální tokeny definují strukturu, tematické dají systému výsledný vzhled. Nová značka? Žádný nový systém.',
    },
    {
      title: 'Typografie',
      href: `${GLOBAL_TOKENS_ROUTE}/typography`,
      description:
        'Text podle svého účelu, ne podle náhodné velikosti. Od Display po Caption, od Label po Code. Každý styl má svou jasnou roli.',
    },
    {
      title: 'Vizuální asety',
      href: '/icons',
      description:
        'Ikony a ilustrace, které drží pohromadě napříč produkty. Jedna škálovatelná sada připravená pro design i kód.',
    },
  ],
};

export const globalTokens = {
  title: 'Globální tokeny',
  description:
    'Společné hodnoty, díky kterým layouty, vizuální styl i chování komponent drží pohromadě ve všech produktech.',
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
    eyebrow: 'Přístupnost',
    title: 'Snadné ovládání pro každého',
    description:
      'Přístupnost není něco, co řešíme až na konci. Je v DNA Spiritu od prvního návrhu. Barvy splňují WCAG AA a komponenty plně počítají s ovládáním klávesnicí, viditelným focusem i čtečkami obrazovky.',
    points: [
      'Kontrast podle WCAG AA',
      'Dostatečná akční plocha',
      'Ovládání klávesnicí a viditelný focus',
      'Podpora čteček obrazovky',
    ],
    color: '#2e8172',
  },
  {
    eyebrow: 'Kreativita',
    title: 'Tvoje značka je vítaná',
    description:
      'Spirit se přizpůsobí tvé značce, ne naopak. Tematické tokeny řídí barvy, typografii, stíny i gradienty. Potřebuješ čtyři odstíny, nebo patnáct? Nastav si vlastní paletu a Spirit už pohlídá, aby všechno drželo konzistenci.',
    points: [
      'Vlastní typografie a barvy',
      'Upravitelný vzhled komponent',
      'Podpora gradientů a customizace',
      'Ověřeno na pěti značkách',
    ],
    color: '#cf6633',
  },
  {
    eyebrow: 'Šablony',
    title: 'Nekresli to samé dvakrát',
    description:
      'Spousta věcí už byla vymyšlena, navržena a prověřena v reálném provozu. Máme šablony častých kompozic a designových bloků. Prohlédni si hotová řešení, inspiruj se a začni tam, kde ostatní teprve startují.',
    points: ['40+ patternů a šablon', 'Ověřené UX na produktech', 'Kontinuální rozvoj'],
    color: '#2658a0',
  },
];

// The questions of this page. The heading of the section is shared with the homepage.
export const faqItems = [
  {
    question: 'Můžu použít vlastní písmo?',
    answer:
      'Jasně! Spirit s vlastní typografií počítá. Rodinu písma, velikosti, řezy i řádkování snadno nastavíš pomocí tokenů a necháš je propsat celým systémem.',
  },
  {
    question: 'Jak navrhnout novou komponentu?',
    answer:
      'Máš nápad na něco, co ve Spiritu chybí? Ozvi se nám na GitHubu. Pokud řešení dává smysl pro více produktů, rádi ho probereme a posuneme dál společně.',
  },
];
