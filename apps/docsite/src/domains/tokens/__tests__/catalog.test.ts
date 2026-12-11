import fs from 'node:fs';
import path from 'node:path';
import * as designTokens from '@alma-oss/spirit-design-tokens';
import { buildTokenCatalog, groupThemeColorTokens, THEME_COLOR_GROUPS, type ThemeColorGroup } from '../model/catalog';
import { toTokenName } from '../model/format';
import { alphaScaleSections, colorScaleSections } from '../model/palette';
import { renderTokenTagsAsMarkdown } from '../model/tokenTags';
import { THEME_KEYS, type TokenSection } from '../model/types';

const DESIGN_DOCS = path.resolve(__dirname, '../../../../../../docs/design');

describe('buildTokenCatalog', () => {
  const catalog = buildTokenCatalog();
  const findToken = (name: string) => catalog.find((token) => token.name === name);

  it('should hold a value for each theme on every theme color', () => {
    const themeTokens = catalog.filter((token) => token.kind === 'theme');

    expect(themeTokens.length).toBeGreaterThan(100);

    themeTokens.forEach((token) => {
      THEME_KEYS.forEach((theme) => {
        expect(token.kind === 'theme' && token.values[theme]).toMatch(/^(#|rgba?\()/);
      });
    });
  });

  it('should not list shadow length parts as theme colors', () => {
    expect(findToken('shadow-100-blur-radius-01')).toBeUndefined();
    expect(findToken('shadow-100')).toMatchObject({ kind: 'single', category: 'shadow' });
  });

  it('should keep the CSS variables for live samples and resolve them for reading', () => {
    const shadow = findToken('shadow-100');

    expect(shadow?.kind === 'single' && shadow.cssValue).toContain('var(--spirit-shadow-100');
    expect(shadow?.kind === 'single' && shadow.value).not.toContain('var(');
  });
});

describe('groupThemeColorTokens', () => {
  it.each(Object.keys(THEME_COLOR_GROUPS) as ThemeColorGroup[])('should return tokens for the %s group', (group) => {
    const sections = groupThemeColorTokens(group);

    expect(sections.length).toBeGreaterThan(0);

    sections.forEach((section) => {
      expect(section.tokens.length).toBeGreaterThan(0);

      section.tokens.forEach((token) => expect(token.name.startsWith(`${group}-`)).toBe(true));
    });
  });

  it('should split a group into its subgroups', () => {
    expect(groupThemeColorTokens('form-field').map(({ title }) => title)).toEqual([
      'form-field',
      'form-field-fill',
      'form-field-outline',
    ]);
    expect(groupThemeColorTokens('link')[0]?.tokens.map(({ name }) => name)).toEqual(['link-state-visited']);
  });

  it('should keep each token in exactly one section', () => {
    const names = groupThemeColorTokens('emotion').flatMap((section) => section.tokens.map(({ name }) => name));

    expect(new Set(names).size).toBe(names.length);
    expect(names).toHaveLength(36);
  });
});

const values = (sections: TokenSection[]) =>
  Object.fromEntries(
    sections.flatMap(({ tokens }) => tokens.map((token) => [token.name, token.kind === 'single' && token.value])),
  );

describe('colorScaleSections', () => {
  it('should list steps 100 to 1500 for each color scale', () => {
    const sections = colorScaleSections();

    expect(sections.map(({ title }) => title)).toEqual([
      'Cloudy',
      'Purple',
      'Green',
      'Orange',
      'Blue',
      'Red',
      'Yellow',
    ]);

    sections.forEach(({ tokens }) => expect(tokens).toHaveLength(15));

    expect(values(sections)).toMatchObject({
      'cloudy-100': '#f9f9f9',
      'purple-1000': '#7847ff',
      'yellow-1500': '#403000',
    });
  });
});

describe('alphaScaleSections', () => {
  it('should add 5% opacity on each step', () => {
    const sections = alphaScaleSections();

    expect(sections.map(({ title }) => title)).toEqual(['Alpha-dark', 'Alpha-light']);
    expect(values(sections)).toMatchObject({
      'alpha-dark-0': 'rgba(26,27,27,0)',
      'alpha-dark-300': 'rgba(26,27,27,0.15)',
      'alpha-dark-1100': 'rgba(26,27,27,0.55)',
      'alpha-light-1000': 'rgba(255,255,255,0.5)',
    });
    expect(sections.map(({ tokens }) => tokens.at(-1)?.name)).toEqual(['alpha-dark-1100', 'alpha-light-1000']);
  });
});

/**
 * Shadow length parts are covered by the composed `shadow-*` tokens. The prefix is configuration, not a token.
 *
 * @param exportName
 */
const isExcluded = (exportName: string) => /^shadow\d+[A-Z]/.test(exportName) || exportName === 'cssVariablePrefix';

const isTypographyStyle = (value: unknown) => {
  const mobile = (value as { mobile?: unknown } | null)?.mobile;

  return typeof mobile === 'object' && mobile !== null && 'fontSize' in mobile;
};

const packageTokenNames = () => {
  const themeExports = Object.values(designTokens.themes).flatMap(({ tokens }) => Object.keys(tokens));
  const globalExports = Object.entries(designTokens as Record<string, unknown>)
    .filter(([, value]) => typeof value === 'string' || typeof value === 'number' || isTypographyStyle(value))
    .map(([exportName]) => exportName);

  return new Set([...themeExports, ...globalExports].filter((name) => !isExcluded(name)).map(toTokenName));
};

const renderedTokenNames = () => {
  const markdownFiles = fs
    .readdirSync(DESIGN_DOCS, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.md'));
  const markdown = markdownFiles
    .map((file) => renderTokenTagsAsMarkdown(fs.readFileSync(path.join(DESIGN_DOCS, file), 'utf8')))
    .join('\n');

  return new Set([...markdown.matchAll(/^\| ([a-z0-9-]+) \|/gm)].map(([, name]) => name));
};

describe('token pages', () => {
  it('should show every token of the design tokens package on a docs/design page', () => {
    const rendered = renderedTokenNames();

    expect([...packageTokenNames()].filter((name) => !rendered.has(name))).toEqual([]);
  });
});
