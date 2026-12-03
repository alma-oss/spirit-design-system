export interface ThemeToken {
  /** The token name without the prefix of the CSS variable, e.g. `text-primary`. */
  name: string;
  /** The value of the token in every theme, in the order of the themes. */
  values: string[];
}

export interface ThemeTokenGroupDefinition {
  /** The start of the names of the tokens of the group, e.g. `emotion` or `component-button`. */
  prefix: string;
  title: string;
  description: string;
  /** A group with many tokens is split into sections by the word after the prefix, e.g. `emotion-danger`. */
  isSplit?: boolean;
  /**
   * Sections with a set order and title, for a group whose token names do not give good ones.
   * Tokens of no listed section come first without a title, or, in a split group, last in sections
   * by the word after the prefix.
   */
  sections?: ThemeTokenSectionDefinition[];
  /** Token names with a set order. They come before the other tokens, which keep the order of the package. */
  tokenOrder?: string[];
}

export interface ThemeTokenSectionDefinition {
  /** The start of the names of the tokens of the section, e.g. `link-state-visited`. */
  prefix: string;
  title: string;
}

export interface ThemeTokenSection {
  /** Empty when the group is not split. */
  id: string;
  title: string;
  tokens: ThemeToken[];
}

export interface ThemeTokenGroup {
  id: string;
  title: string;
  description: string;
  sections: ThemeTokenSection[];
}

// The groups of the Page in the order they are listed. The descriptions are drafts.
export const THEME_TOKEN_GROUPS: ThemeTokenGroupDefinition[] = [
  {
    prefix: 'background',
    title: 'Background',
    description: 'Colors of the page and of the surfaces that sit on it.',
    sections: [{ prefix: 'background-interactive', title: 'Interactive' }],
    tokenOrder: ['background-primary', 'background-secondary', 'background-tertiary', 'background-backdrop'],
  },
  { prefix: 'text', title: 'Text', description: 'Colors of text, from the most to the least prominent.' },
  {
    prefix: 'border',
    title: 'Border',
    description: 'Colors of lines that separate content or outline an element.',
    sections: [{ prefix: 'border-interactive', title: 'Interactive' }],
  },
  {
    prefix: 'link',
    title: 'Link',
    description: 'Colors of links in all their states.',
    sections: [
      { prefix: 'link-primary', title: 'Primary' },
      { prefix: 'link-secondary', title: 'Secondary' },
      { prefix: 'link-tertiary', title: 'Tertiary' },
      { prefix: 'link-state-visited', title: 'Visited' },
    ],
  },
  { prefix: 'focus', title: 'Focus', description: 'The color of the ring around the element that has keyboard focus.' },
  {
    prefix: 'disabled',
    title: 'Disabled',
    description: 'Colors of elements that cannot be used at the moment.',
  },
  {
    prefix: 'selected',
    title: 'Selected',
    description: 'Colors of elements that are chosen or switched on.',
  },
  {
    prefix: 'neutral',
    title: 'Neutral',
    description: 'Colors of elements that carry no brand or emotional meaning.',
  },
  {
    prefix: 'emotion',
    title: 'Emotion',
    description: 'Colors that tell the user about success, information, a warning, or danger.',
    isSplit: true,
  },
  {
    prefix: 'accent',
    title: 'Accent',
    description: 'Extra colors for telling apart categories, tags, and decorative content.',
    isSplit: true,
  },
  {
    prefix: 'form-field',
    title: 'Form Field',
    description: 'Colors of inputs, their labels, and their validation states.',
    sections: [
      { prefix: 'form-field-fill', title: 'Fill' },
      { prefix: 'form-field-outline', title: 'Outline' },
    ],
  },
  { prefix: 'gradient', title: 'Gradient', description: 'Colors that the gradients are made of.', isSplit: true },
  { prefix: 'shadow', title: 'Shadow', description: 'Colors of the shadows that lift an element above the page.' },
  {
    prefix: 'component-button',
    title: 'Button',
    description: 'Colors of the Button component for each of its variants.',
    isSplit: true,
  },
  { prefix: 'component-header', title: 'Header', description: 'Colors of the Header component.' },
  {
    prefix: 'component-navigation-item',
    title: 'Navigation Item',
    description: 'Colors of an item of the Navigation component.',
  },
  {
    prefix: 'component-pagination',
    title: 'Pagination',
    description: 'Colors of the Pagination component for the current page and the other pages.',
    isSplit: true,
  },
  {
    prefix: 'component-pricing-plan',
    title: 'Pricing Plan',
    description: 'Colors of the Pricing Plan component.',
  },
  {
    prefix: 'component-toggle',
    title: 'Toggle',
    description: 'Colors of the Toggle component when it is on and off.',
    isSplit: true,
  },
];

const OTHER_GROUP: ThemeTokenGroupDefinition = {
  prefix: '',
  title: 'Other',
  description: 'Tokens that do not belong to any of the groups above.',
};

const hasPrefix = (name: string, prefix: string) => name === prefix || name.startsWith(`${prefix}-`);

const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

// A section sits under the heading of its group, so its title is the word alone, e.g. `Danger` under Emotion.
// A number says nothing alone, so it keeps the title of the group, e.g. `Accent 01`.
const toSectionTitle = (groupTitle: string, word: string) =>
  /^\d+$/u.test(word) ? `${groupTitle} ${word}` : capitalize(word);

const toSections = (
  { prefix, title, isSplit, sections: listed = [] }: ThemeTokenGroupDefinition,
  tokens: ThemeToken[],
) => {
  if (!isSplit && listed.length === 0) {
    return [{ id: '', title: '', tokens }];
  }

  const listedSections = listed
    .map((section) => ({
      id: section.prefix,
      title: section.title,
      tokens: tokens.filter(({ name }) => hasPrefix(name, section.prefix)),
    }))
    .filter((section) => section.tokens.length > 0);
  const otherTokens = tokens.filter(({ name }) => !listed.some((section) => hasPrefix(name, section.prefix)));

  if (!isSplit) {
    return [...(otherTokens.length > 0 ? [{ id: '', title: '', tokens: otherTokens }] : []), ...listedSections];
  }

  return otherTokens.reduce<ThemeTokenSection[]>((sections, token) => {
    const word = token.name.slice(prefix.length + 1).split('-')[0] ?? '';
    const id = `${prefix}-${word}`;
    const section = sections.find((item) => item.id === id);

    if (section) {
      section.tokens.push(token);

      return sections;
    }

    return [...sections, { id, title: toSectionTitle(title, word), tokens: [token] }];
  }, listedSections);
};

/**
 * Sorts the tokens into the groups of the Page. A token belongs to the group whose prefix starts its name,
 * by whole words. Tokens of no group are listed last, so a new token of the package never goes missing.
 * Groups without tokens are left out.
 *
 * @param tokens
 * @param definitions
 */
export const getThemeTokenGroups = (tokens: ThemeToken[], definitions = THEME_TOKEN_GROUPS): ThemeTokenGroup[] => {
  const findDefinition = (name: string) => definitions.find(({ prefix }) => hasPrefix(name, prefix)) ?? OTHER_GROUP;

  return [...definitions, OTHER_GROUP].flatMap((definition) => {
    const order = definition.tokenOrder ?? [];
    const rank = ({ name }: ThemeToken) => (order.includes(name) ? order.indexOf(name) : order.length);
    const groupTokens = tokens
      .filter(({ name }) => findDefinition(name) === definition)
      .sort((a, b) => rank(a) - rank(b));

    return groupTokens.length > 0
      ? [
          {
            id: definition.prefix || 'other',
            title: definition.title,
            description: definition.description,
            sections: toSections(definition, groupTokens),
          },
        ]
      : [];
  });
};
