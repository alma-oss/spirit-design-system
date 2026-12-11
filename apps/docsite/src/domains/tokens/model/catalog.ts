import * as designTokens from '@alma-oss/spirit-design-tokens';
import { compareTokenNames, formatLength, resolveCssVariableFallbacks, toTokenName } from './format';
import {
  type SingleValueCategory,
  type SingleValueToken,
  THEME_KEYS,
  type ThemeColorToken,
  type ThemeKey,
  type Token,
  type TokenSection,
  TYPOGRAPHY_BREAKPOINTS,
  type TypographyStyle,
  type TypographyToken,
} from './types';

const THEME_EXPORTS: Record<ThemeKey, Record<string, unknown>> = {
  lightDefault: designTokens.themes.themeLightDefault.tokens,
  lightOnBrand: designTokens.themes.themeLightOnBrand.tokens,
};

/** Shadow length parts are exported next to theme colors. The composed `shadow-*` tokens cover them. */
const SHADOW_PART = /^shadow\d+[A-Z]/;

const SINGLE_VALUE_CATEGORIES: [RegExp, SingleValueCategory][] = [
  [/^space\d/, 'spacing'],
  [/^radius(\d|Full)/, 'radius'],
  [/^(button|formField)(Small|Medium|Large)Radius/, 'radius'],
  [/^paginationRadius/, 'radius'],
  [/^borderWidth\d/, 'border'],
  [/^(shadow\d+|focusRing)$/, 'shadow'],
  [/^gradient[A-Z][a-zA-Z]*$/, 'gradient'],
  [/^breakpoint[A-Z]/, 'breakpoint'],
  [/^container[A-Z]/, 'container'],
  [/^grid[A-Z]/, 'grid'],
  [/^(typography|fontSizeBase)[A-Z]/, 'device'],
];

const LENGTH_CATEGORIES: ReadonlySet<SingleValueCategory> = new Set([
  'spacing',
  'radius',
  'border',
  'breakpoint',
  'container',
  'grid',
  'device',
]);

const singleValueCategory = (exportName: string): SingleValueCategory | undefined =>
  SINGLE_VALUE_CATEGORIES.find(([pattern]) => pattern.test(exportName))?.[1];

const isTypographyStyle = (value: unknown): value is Partial<Record<string, TypographyStyle>> =>
  typeof value === 'object' &&
  value !== null &&
  'mobile' in value &&
  typeof (value as { mobile: unknown }).mobile === 'object' &&
  'fontSize' in ((value as { mobile: object }).mobile ?? {});

const toSingleValueToken = (
  exportName: string,
  category: SingleValueCategory,
  raw: string | number,
): SingleValueToken => {
  const cssValue = String(raw);
  const readable = resolveCssVariableFallbacks(cssValue);

  return {
    kind: 'single',
    name: toTokenName(exportName),
    category,
    value: LENGTH_CATEGORIES.has(category) ? formatLength(readable) : readable,
    cssValue,
  };
};

const toTypographyToken = (exportName: string, value: Partial<Record<string, TypographyStyle>>): TypographyToken => ({
  kind: 'typography',
  name: toTokenName(exportName),
  category: 'typography',
  styles: Object.fromEntries(
    TYPOGRAPHY_BREAKPOINTS.filter((breakpoint) => value[breakpoint]).map((breakpoint) => [
      breakpoint,
      value[breakpoint],
    ]),
  ),
});

const themeColorTokens = (): ThemeColorToken[] =>
  Object.entries(THEME_EXPORTS.lightDefault)
    .filter(([exportName, value]) => typeof value === 'string' && !SHADOW_PART.test(exportName))
    .map(([exportName]) => ({
      kind: 'theme',
      name: toTokenName(exportName),
      category: 'color',
      values: Object.fromEntries(
        THEME_KEYS.map((theme) => [theme, String(THEME_EXPORTS[theme][exportName] ?? '')]),
      ) as Record<ThemeKey, string>,
    }));

const globalTokens = (): Token[] =>
  Object.entries(designTokens as Record<string, unknown>).flatMap(([exportName, value]): Token[] => {
    if (isTypographyStyle(value)) {
      return [toTypographyToken(exportName, value)];
    }

    if (typeof value !== 'string' && typeof value !== 'number') {
      return [];
    }

    const category = singleValueCategory(exportName);

    return category ? [toSingleValueToken(exportName, category, value)] : [];
  });

let catalog: Token[] | undefined;

/**
 * Every Spirit token of `@alma-oss/spirit-design-tokens`: theme colors with a value for each theme,
 * global and device tokens, and typography styles.
 */
export const buildTokenCatalog = (): Token[] => {
  catalog ??= [...themeColorTokens(), ...globalTokens()];

  return catalog;
};

/**
 * Catalog tokens of one category, sorted by name with numeric steps in order.
 *
 * @param category Token category
 * @param filter Optional extra condition on the token name
 */
export const tokensByCategory = (
  category: Token['category'],
  filter: (name: string) => boolean = () => true,
): Token[] =>
  buildTokenCatalog()
    .filter((token) => token.category === category && filter(token.name))
    .sort((a, b) => compareTokenNames(a.name, b.name));

/**
 * Theme color groups as documented on the Theme Tokens pages.
 * Each subgroup becomes its own table, named `<group>-<subgroup>`; the remaining tokens stay under `<group>`.
 */
export const THEME_COLOR_GROUPS = {
  text: [],
  accent: ['01', '02', '03', '04', '05', '06'],
  background: ['interactive'],
  border: ['interactive'],
  link: ['primary', 'secondary', 'tertiary'],
  'form-field': ['fill', 'outline'],
  'component-button': ['primary', 'secondary', 'tertiary', 'plain'],
  'component-header': [],
  'component-navigation': [],
  'component-pagination': ['selected', 'unselected'],
  'component-pricing-plan': [],
  'component-toggle': [],
  selected: [],
  disabled: [],
  neutral: [],
  emotion: ['informative', 'success', 'warning', 'danger'],
  focus: [],
  gradient: ['basic-overlay', 'primary', 'secondary', 'skeleton'],
  shadow: [],
} as const satisfies Record<string, readonly string[]>;

export type ThemeColorGroup = keyof typeof THEME_COLOR_GROUPS;

export const isThemeColorGroup = (value: string): value is ThemeColorGroup => Object.hasOwn(THEME_COLOR_GROUPS, value);

/**
 * Theme color tokens of one group, split into its subgroups.
 * `form-field` matches `form-field-label` but not a group that only starts with the same letters.
 *
 * @param group Theme color group name
 */
export const groupThemeColorTokens = (group: ThemeColorGroup): TokenSection[] => {
  const tokens = buildTokenCatalog().filter(
    (token): token is ThemeColorToken => token.kind === 'theme' && token.name.startsWith(`${group}-`),
  );
  const subgroups: readonly string[] = THEME_COLOR_GROUPS[group];
  const subgroupOf = (name: string) => subgroups.find((subgroup) => name.startsWith(`${group}-${subgroup}-`));

  const sections: TokenSection[] = [
    { id: group, title: group, tokens: tokens.filter((token) => !subgroupOf(token.name)) },
    ...subgroups.map((subgroup) => ({
      id: `${group}-${subgroup}`,
      title: `${group}-${subgroup}`,
      tokens: tokens.filter((token) => subgroupOf(token.name) === subgroup),
    })),
  ];

  return sections.filter((section) => section.tokens.length > 0);
};
