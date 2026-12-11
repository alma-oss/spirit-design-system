export const THEME_KEYS = ['lightDefault', 'lightOnBrand'] as const;

export type ThemeKey = (typeof THEME_KEYS)[number];

export const THEME_LABELS: Record<ThemeKey, string> = {
  lightDefault: 'Light default',
  lightOnBrand: 'Light on brand',
};

export const TYPOGRAPHY_BREAKPOINTS = ['mobile', 'tablet', 'desktop'] as const;

export type TypographyBreakpoint = (typeof TYPOGRAPHY_BREAKPOINTS)[number];

export interface TypographyStyle {
  fontFamily: string;
  fontSize: string;
  fontStyle: string;
  fontWeight: number;
  lineHeight: number;
}

export type SingleValueCategory =
  'palette' | 'spacing' | 'radius' | 'border' | 'shadow' | 'gradient' | 'breakpoint' | 'container' | 'grid' | 'device';

/** A theme color: one value for each shipped theme. */
export interface ThemeColorToken {
  kind: 'theme';
  name: string;
  category: 'color';
  values: Record<ThemeKey, string>;
}

/** A token with one value. `cssValue` keeps CSS variables for live samples, `value` is for reading. */
export interface SingleValueToken {
  kind: 'single';
  name: string;
  category: SingleValueCategory;
  value: string;
  cssValue: string;
}

export interface TypographyToken {
  kind: 'typography';
  name: string;
  category: 'typography';
  styles: Partial<Record<TypographyBreakpoint, TypographyStyle>>;
}

export type Token = ThemeColorToken | SingleValueToken | TypographyToken;

/** Tokens of one kind shown as one table, optionally under a heading. */
export interface TokenSection {
  id: string;
  title?: string;
  tokens: Token[];
}
