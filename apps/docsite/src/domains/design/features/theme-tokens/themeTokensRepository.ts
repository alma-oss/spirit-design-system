import * as designTokens from '@alma-oss/spirit-design-tokens';
import { type ThemeToken } from './themeTokenGroups';

const COLOR_VARIABLE = /^var\(--spirit-color-(.+)\)$/;

export interface Theme {
  label: string;
  tokens: Record<string, unknown>;
  /** The surface of the theme, when it is not the surface of the page. */
  sampleBackdrop?: string;
}

// The themes of the token package, in the order of the value columns of the Page.
export const THEMES: Theme[] = [
  { label: 'Default', tokens: designTokens.themes.themeLightDefault.tokens },
  {
    label: 'On Brand',
    tokens: designTokens.themes.themeLightOnBrand.tokens,
    sampleBackdrop: designTokens.themes.themeLightOnBrand.tokens.backgroundPrimary,
  },
];

/**
 * Lists the color tokens of the token package with their value in every theme.
 * The package maps every color token to its CSS variable, which carries the name of the token.
 *
 * @param variables
 * @param themes
 */
export const fetchThemeTokens = (
  variables: Record<string, unknown> = designTokens,
  themes: Theme[] = THEMES,
): ThemeToken[] =>
  Object.entries(variables).flatMap(([key, variable]) => {
    const name = typeof variable === 'string' ? COLOR_VARIABLE.exec(variable)?.[1] : undefined;
    const values = themes.map(({ tokens }) => tokens[key]);

    return name && values.every((value): value is string => typeof value === 'string') ? [{ name, values }] : [];
  });
