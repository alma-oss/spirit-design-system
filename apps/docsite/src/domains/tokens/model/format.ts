import {
  type SingleValueCategory,
  THEME_KEYS,
  THEME_LABELS,
  TYPOGRAPHY_BREAKPOINTS,
  type Token,
  type TypographyBreakpoint,
  type TypographyStyle,
  type TypographyToken,
} from './types';

/**
 * camelCase token export → kebab-case token name, as used in SCSS and CSS.
 * Digits form their own segment: `space700` → `space-700`, `accent01BackgroundBasic` → `accent-01-background-basic`.
 *
 * @param camel Token export name from `@alma-oss/spirit-design-tokens`
 */
export const toTokenName = (camel: string): string =>
  camel
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .replace(/([0-9])([A-Za-z])/g, '$1-$2')
    .toLowerCase();

const ORDERED_SEGMENTS: Record<string, number> = {
  xsmall: 1,
  small: 2,
  medium: 3,
  large: 4,
  xlarge: 5,
  mobile: 1,
  tablet: 2,
  desktop: 3,
};

const sortKey = (name: string): string =>
  name
    .split('-')
    .map((segment) => (segment in ORDERED_SEGMENTS ? `0${ORDERED_SEGMENTS[segment]}` : segment))
    .join('-');

/**
 * Sorts token names so numeric steps follow their value (`space-100` before `space-1000`),
 * sizes go from xsmall to xlarge, and breakpoints from mobile to desktop.
 *
 * @param a First token name
 * @param b Second token name
 */
export const compareTokenNames = (a: string, b: string): number =>
  sortKey(a).localeCompare(sortKey(b), 'en', { numeric: true, sensitivity: 'base' });

const ROOT_FONT_SIZE_PX = 16;

const FONT_WEIGHT_NAMES: Record<number, string> = {
  400: 'Regular',
  500: 'Medium',
  600: 'Semibold',
  700: 'Bold',
};

const CSS_VARIABLE = /var\(--[a-z0-9-]+,\s*/i;

const remToPx = (value: string): number | undefined => {
  const rem = /^(-?\d*\.?\d+)rem$/.exec(value);

  return rem ? Number(rem[1]) * ROOT_FONT_SIZE_PX : undefined;
};

/**
 * Replaces each `var(--name, fallback)` with its fallback, so a value reads as plain CSS.
 *
 * @param value CSS value that may contain CSS variables with fallbacks
 */
export const resolveCssVariableFallbacks = (value: string): string => {
  let result = value;
  let match = CSS_VARIABLE.exec(result);

  while (match) {
    const start = match.index;
    let depth = 1;
    let index = start + match[0].length;

    while (index < result.length && depth > 0) {
      if (result[index] === '(') depth += 1;
      if (result[index] === ')') depth -= 1;
      index += 1;
    }

    const fallback = result.slice(start + match[0].length, index - 1).trim();
    result = `${result.slice(0, start)}${fallback}${result.slice(index)}`;
    match = CSS_VARIABLE.exec(result);
  }

  return result;
};

/**
 * Appends the pixel size to a rem length: `1rem` → `1rem (16px)`. Other values are returned unchanged.
 *
 * @param value Token value
 */
export const formatLength = (value: string | number): string => {
  const text = String(value);
  const px = remToPx(text);

  return px === undefined ? text : `${text} (${Math.round(px * 100) / 100}px)`;
};

/**
 * Typography style as designers read it: `Inter Semibold 18px/24px`.
 *
 * @param style Typography style of one breakpoint
 */
export const formatTypographyStyle = (style: TypographyStyle): string => {
  const family = style.fontFamily.split(',')[0]?.replace(/['"]/g, '').trim() ?? '';
  const weight = FONT_WEIGHT_NAMES[style.fontWeight] ?? String(style.fontWeight);
  const italic = style.fontStyle === 'italic' ? ' Italic' : '';
  const fontSizePx = remToPx(style.fontSize);

  if (fontSizePx === undefined) {
    return `${family} ${weight}${italic} ${style.fontSize}/${style.lineHeight}`;
  }

  return `${family} ${weight}${italic} ${Math.round(fontSizePx)}px/${Math.round(fontSizePx * style.lineHeight)}px`;
};

/**
 * Typography style for every breakpoint. A breakpoint without its own style inherits the previous one.
 *
 * @param token Typography token
 */
export const typographyStylesByBreakpoint = (token: TypographyToken): Record<TypographyBreakpoint, TypographyStyle> => {
  let previous = token.styles.mobile as TypographyStyle;

  return Object.fromEntries(
    TYPOGRAPHY_BREAKPOINTS.map((breakpoint) => {
      previous = token.styles[breakpoint] ?? previous;

      return [breakpoint, previous];
    }),
  ) as Record<TypographyBreakpoint, TypographyStyle>;
};

interface FormattedColorValue {
  /** The value as shown on the page, e.g. `#7847FF` or `(15%) #1A1B1B`. */
  label: string;
  /** True when the color has an opacity, so its sample needs a backdrop to be visible. */
  hasOpacity: boolean;
}

const RGBA = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([\d.]+)\s*)?\)$/i;
const HEX = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const SHORT_HEX_LENGTHS = [3, 4];
const HEX_COLOR_LENGTH = 6;
const PERCENT = 100;
const MAX_CHANNEL = 255;

const toHexChannel = (channel: number) =>
  Math.min(MAX_CHANNEL, Math.max(0, Math.round(channel)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

const withOpacity = (hex: string, opacity: number): FormattedColorValue => ({
  label: `(${Math.round(opacity * PERCENT)}%) ${hex}`,
  hasOpacity: true,
});

const solid = (hex: string): FormattedColorValue => ({ label: hex, hasOpacity: false });

/**
 * Formats a color for reading: hex colors in capitals and in the long form, and transparent colors
 * as a hex color with the opacity in percent. Other values stay as they are.
 *
 * @param value
 */
export const formatColorValue = (value: string): FormattedColorValue => {
  const trimmed = value.trim();
  const rgba = RGBA.exec(trimmed);

  if (rgba) {
    const [, red, green, blue, alpha] = rgba;
    const hex = `#${[red, green, blue].map((channel) => toHexChannel(Number(channel))).join('')}`;

    return alpha === undefined ? solid(hex) : withOpacity(hex, Math.min(1, Math.max(0, Number(alpha))));
  }

  if (HEX.test(trimmed)) {
    const digits = trimmed.slice(1).toUpperCase();
    const long = SHORT_HEX_LENGTHS.includes(digits.length)
      ? [...digits].map((digit) => digit + digit).join('')
      : digits;
    const hex = `#${long.slice(0, HEX_COLOR_LENGTH)}`;
    const alpha = long.slice(HEX_COLOR_LENGTH);

    return alpha ? withOpacity(hex, parseInt(alpha, 16) / MAX_CHANNEL) : solid(hex);
  }

  return { label: value, hasOpacity: false };
};

/** Single-value categories with a visual sample. Breakpoints, containers, grids, and device scalars have none. */
const SAMPLE_CATEGORIES: ReadonlySet<SingleValueCategory> = new Set([
  'palette',
  'spacing',
  'radius',
  'border',
  'shadow',
  'gradient',
]);

/**
 * Whether a token has a visual sample.
 *
 * @param token Token
 */
export const hasTokenSample = (token: Token): boolean =>
  token.kind !== 'single' || SAMPLE_CATEGORIES.has(token.category);

const capitalize = (value: string) => `${value.charAt(0).toUpperCase()}${value.slice(1)}`;

/**
 * Value column titles of a token table: one per theme, one per breakpoint, or a single value.
 *
 * @param token Token
 */
export const tokenValueColumns = (token: Token): string[] => {
  switch (token.kind) {
    case 'theme':
      return THEME_KEYS.map((theme) => THEME_LABELS[theme]);
    case 'typography':
      return TYPOGRAPHY_BREAKPOINTS.map(capitalize);
    default:
      return ['Value'];
  }
};

/**
 * Readable token values in the order of `tokenValueColumns`, shared by the page tables and the Markdown output.
 *
 * @param token Token
 */
export const tokenValueLabels = (token: Token): string[] => {
  switch (token.kind) {
    case 'theme':
      return THEME_KEYS.map((theme) => formatColorValue(token.values[theme]).label);
    case 'typography': {
      const styles = typographyStylesByBreakpoint(token);

      return TYPOGRAPHY_BREAKPOINTS.map((breakpoint) => formatTypographyStyle(styles[breakpoint]));
    }
    default:
      return [token.category === 'palette' ? formatColorValue(token.value).label : token.value];
  }
};
