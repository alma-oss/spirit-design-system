import {
  compareTokenNames,
  formatColorValue,
  formatLength,
  formatTypographyStyle,
  resolveCssVariableFallbacks,
  toTokenName,
  tokenValueColumns,
  tokenValueLabels,
  typographyStylesByBreakpoint,
} from '../model/format';
import type { Token, TypographyStyle } from '../model/types';

const style = (fontSize: string, lineHeight: number, fontWeight = 400): TypographyStyle => ({
  fontFamily: '"Inter", sans-serif',
  fontSize,
  fontStyle: 'normal',
  fontWeight,
  lineHeight,
});

describe('toTokenName', () => {
  it.each([
    ['space700', 'space-700'],
    ['borderWidth100', 'border-width-100'],
    ['accent01BackgroundBasic', 'accent-01-background-basic'],
    ['radiusFull', 'radius-full'],
    ['headingXlargeBold', 'heading-xlarge-bold'],
    ['componentButtonPrimaryStateDefault', 'component-button-primary-state-default'],
  ])('should turn %s into %s', (camel, kebab) => {
    expect(toTokenName(camel)).toBe(kebab);
  });
});

describe('compareTokenNames', () => {
  it('should sort numeric steps by value', () => {
    expect(['space-1000', 'space-200', 'space-100', 'space-0'].sort(compareTokenNames)).toEqual([
      'space-0',
      'space-100',
      'space-200',
      'space-1000',
    ]);
  });

  it('should put named steps after numeric ones', () => {
    expect(['radius-full', 'radius-500', 'radius-0'].sort(compareTokenNames)).toEqual([
      'radius-0',
      'radius-500',
      'radius-full',
    ]);
  });

  it('should sort sizes and breakpoints by scale', () => {
    expect(['grid-spacing-desktop', 'grid-spacing-mobile', 'grid-spacing-tablet'].sort(compareTokenNames)).toEqual([
      'grid-spacing-mobile',
      'grid-spacing-tablet',
      'grid-spacing-desktop',
    ]);
    expect(
      ['container-xlarge-max-width', 'container-small-max-width', 'container-xsmall-max-width'].sort(compareTokenNames),
    ).toEqual(['container-xsmall-max-width', 'container-small-max-width', 'container-xlarge-max-width']);
  });
});

describe('resolveCssVariableFallbacks', () => {
  it('should replace CSS variables with their fallbacks', () => {
    expect(
      resolveCssVariableFallbacks(
        'var(--spirit-shadow-100-offset-x-01, 0) var(--spirit-shadow-100-offset-y-01, 0.125rem) var(--spirit-color-shadow-01, #0000001a)',
      ),
    ).toBe('0 0.125rem #0000001a');
  });

  it('should keep nested functions in a fallback', () => {
    expect(
      resolveCssVariableFallbacks('linear-gradient(var(--gradient-angle, 90deg), var(--color, rgb(0 0 0)) 0%)'),
    ).toBe('linear-gradient(90deg, rgb(0 0 0) 0%)');
  });
});

describe('formatLength', () => {
  it('should append pixels to rem values', () => {
    expect(formatLength('0.125rem')).toBe('0.125rem (2px)');
    expect(formatLength('624.9375rem')).toBe('624.9375rem (9999px)');
  });

  it('should leave other values unchanged', () => {
    expect(formatLength(0)).toBe('0');
    expect(formatLength('1px')).toBe('1px');
    expect(formatLength('12')).toBe('12');
  });
});

describe('formatTypographyStyle', () => {
  it('should read like the design spec', () => {
    expect(formatTypographyStyle(style('1.125rem', 1.3333, 600))).toBe('Inter Semibold 18px/24px');
  });
});

describe('typographyStylesByBreakpoint', () => {
  it('should inherit the previous breakpoint style', () => {
    const mobile = style('2rem', 1.1875);
    const desktop = style('2.5rem', 1.2);

    expect(
      typographyStylesByBreakpoint({
        kind: 'typography',
        name: 'heading-large-bold',
        category: 'typography',
        styles: { mobile, desktop },
      }),
    ).toEqual({ mobile, tablet: mobile, desktop });
  });
});

describe('formatColorValue', () => {
  it.each([
    ['#7847ff', { label: '#7847FF', hasOpacity: false }],
    ['rgba(26,27,27,0.15)', { label: '(15%) #1A1B1B', hasOpacity: true }],
    ['rgba(255, 255, 255, 0.5)', { label: '(50%) #FFFFFF', hasOpacity: true }],
    ['rgba(26,27,27,0)', { label: '(0%) #1A1B1B', hasOpacity: true }],
    ['#fff0', { label: '(0%) #FFFFFF', hasOpacity: true }],
    ['#1a1b1b80', { label: '(50%) #1A1B1B', hasOpacity: true }],
    ['#666', { label: '#666666', hasOpacity: false }],
    ['rgb(26,27,27)', { label: '#1A1B1B', hasOpacity: false }],
    ['transparent', { label: 'transparent', hasOpacity: false }],
  ])('should format %s', (value, expected) => {
    expect(formatColorValue(value)).toEqual(expected);
  });
});

describe('tokenValueColumns and tokenValueLabels', () => {
  const themeToken: Token = {
    kind: 'theme',
    name: 'text-primary',
    category: 'color',
    values: { lightDefault: '#202020', lightOnBrand: 'rgba(255,255,255,0.5)' },
  };
  const paletteToken: Token = {
    kind: 'single',
    name: 'cloudy-100',
    category: 'palette',
    value: '#f9f9f9',
    cssValue: '#f9f9f9',
  };
  const spacingToken: Token = {
    kind: 'single',
    name: 'space-700',
    category: 'spacing',
    value: '1rem (16px)',
    cssValue: '1rem',
  };
  const typographyToken: Token = {
    kind: 'typography',
    name: 'typography-body-medium-text-regular',
    category: 'typography',
    styles: { mobile: style('1rem', 1.5), desktop: style('1.125rem', 1.5) },
  };

  it.each<[string, Token, string[], string[]]>([
    ['a theme color', themeToken, ['Light default', 'Light on brand'], ['#202020', '(50%) #FFFFFF']],
    ['a palette color', paletteToken, ['Value'], ['#F9F9F9']],
    ['a single value', spacingToken, ['Value'], ['1rem (16px)']],
    [
      'a typography style',
      typographyToken,
      ['Mobile', 'Tablet', 'Desktop'],
      ['Inter Regular 16px/24px', 'Inter Regular 16px/24px', 'Inter Regular 18px/27px'],
    ],
  ])('should give one readable label per column for %s', (_, token, columns, labels) => {
    expect(tokenValueColumns(token)).toEqual(columns);
    expect(tokenValueLabels(token)).toEqual(labels);
  });
});
