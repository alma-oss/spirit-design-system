import { groupThemeColorTokens, isThemeColorGroup, tokensByCategory } from './catalog';
import { tokenValueColumns, tokenValueLabels } from './format';
import { alphaScaleSections, colorScaleSections } from './palette';
import type { Token, TokenSection } from './types';

const TYPOGRAPHY_FAMILIES = ['display', 'heading', 'body', 'label', 'action', 'input', 'caption', 'eyebrow', 'code'];

const COMPONENT_RADII = ['button', 'form-field', 'pagination'];

const single = (id: string, tokens: Token[]): TokenSection[] => (tokens.length ? [{ id, tokens }] : []);

/**
 * One titled section for each name prefix, with the tokens of the category named `<prefix>` or `<prefix>-…`.
 *
 * @param category Token category
 * @param prefixes Token name prefixes, in the order of the sections
 */
const sectionsByPrefix = (category: Token['category'], prefixes: string[]): TokenSection[] =>
  prefixes
    .map((prefix) => ({
      id: prefix,
      title: prefix,
      tokens: tokensByCategory(category, (name) => name === prefix || name.startsWith(`${prefix}-`)),
    }))
    .filter((section) => section.tokens.length > 0);

const isGlobalRadius = (name: string) => name.startsWith('radius-');

/**
 * Sections for each token tag used in the `docs/design` token pages.
 * The docsite renders them as swatches and tables, the markdown output as GFM tables.
 */
export const TOKEN_TAGS = {
  ColorPalette: ({ group }: { group?: string }) => (group === 'alpha' ? alphaScaleSections() : colorScaleSections()),
  ThemeColorTokens: ({ group = '' }: { group?: string }) =>
    isThemeColorGroup(group) ? groupThemeColorTokens(group) : [],
  SpacingTokens: () => single('spacing', tokensByCategory('spacing')),
  RadiusTokens: ({ group }: { group?: string }) =>
    group === 'component'
      ? sectionsByPrefix('radius', COMPONENT_RADII)
      : single('radius', tokensByCategory('radius', isGlobalRadius)),
  BorderTokens: () => single('border', tokensByCategory('border')),
  ShadowTokens: () => single('shadow', tokensByCategory('shadow')),
  GradientTokens: () => single('gradient', tokensByCategory('gradient')),
  TypographyTokens: () => sectionsByPrefix('typography', TYPOGRAPHY_FAMILIES),
  DeviceTokens: () =>
    sectionsByPrefix('device', ['font-size-base', ...TYPOGRAPHY_FAMILIES.map((family) => `typography-${family}`)]),
  BreakpointTokens: () => single('breakpoint', tokensByCategory('breakpoint')),
  ContainerTokens: () => single('container', tokensByCategory('container')),
  GridTokens: () => single('grid', tokensByCategory('grid')),
} satisfies Record<string, (props: { group?: string }) => TokenSection[]>;

export type TokenTagName = keyof typeof TOKEN_TAGS;

const TOKEN_TAG_LINE = /^<([A-Z][A-Za-z]+)((?:\s+[a-z][A-Za-z]*="[^"]*")*)\s*\/>[ \t]*$/gm;
const TAG_ATTRIBUTE = /([a-z][A-Za-z]*)="([^"]*)"/g;

const escapeCell = (value: string) => value.replace(/\|/g, '\\|');

const markdownTable = (tokens: Token[]): string => {
  const [first] = tokens;

  if (!first) {
    return '';
  }

  const header = ['Token', ...tokenValueColumns(first)];
  const rows = tokens.map((token) => [token.name, ...tokenValueLabels(token)]);
  const lines = [header, header.map(() => '---'), ...rows].map(
    (cells) => `| ${cells.map((cell) => escapeCell(cell)).join(' | ')} |`,
  );

  return lines.join('\n');
};

const sectionsMarkdown = (sections: TokenSection[]): string =>
  sections
    .map((section) =>
      [section.title ? `### ${section.title}` : '', markdownTable(section.tokens)].filter(Boolean).join('\n\n'),
    )
    .join('\n\n');

/**
 * Replaces each token tag on its own line (for example `<ThemeColorTokens group="text" />`) with GFM tables.
 * Unknown tags are left unchanged.
 *
 * @param source Markdown source of a token page
 */
export const renderTokenTagsAsMarkdown = (source: string): string =>
  source.replace(TOKEN_TAG_LINE, (line, tagName: string, attributes: string) => {
    if (!Object.hasOwn(TOKEN_TAGS, tagName)) {
      return line;
    }

    const props = Object.fromEntries([...attributes.matchAll(TAG_ATTRIBUTE)].map(([, key, value]) => [key, value]));

    return sectionsMarkdown(TOKEN_TAGS[tagName as TokenTagName](props));
  });
