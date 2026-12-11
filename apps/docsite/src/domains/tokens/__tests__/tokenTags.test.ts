import { renderTokenTagsAsMarkdown, TOKEN_TAGS } from '../model/tokenTags';

describe('TOKEN_TAGS', () => {
  it.each(Object.keys(TOKEN_TAGS) as (keyof typeof TOKEN_TAGS)[])('should give the %s tag content', (tagName) => {
    const sections = TOKEN_TAGS[tagName]({ group: 'text' });

    expect(sections.length).toBeGreaterThan(0);

    sections.forEach((section) => expect(section.tokens.length).toBeGreaterThan(0));
  });

  it('should return nothing for an unknown theme group', () => {
    expect(TOKEN_TAGS.ThemeColorTokens({ group: 'unknown' })).toEqual([]);
  });

  it('should split the radius tokens into global and component radii', () => {
    expect(TOKEN_TAGS.RadiusTokens({})[0]?.tokens.every(({ name }) => name.startsWith('radius-'))).toBe(true);
    expect(TOKEN_TAGS.RadiusTokens({ group: 'component' }).map(({ title }) => title)).toEqual([
      'button',
      'form-field',
      'pagination',
    ]);
  });
});

describe('renderTokenTagsAsMarkdown', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should replace a theme tag with a table for each theme', () => {
    const markdown = renderTokenTagsAsMarkdown('Intro.\n\n<ThemeColorTokens group="text" />\n\nOutro.');

    expect(markdown).toContain('Intro.');
    expect(markdown).toContain('Outro.');
    expect(markdown).not.toContain('<ThemeColorTokens');
    expect(markdown).toContain('### text');
    expect(markdown).toContain('| Token | Light default | Light on brand |');
    expect(markdown).toMatch(/\| text-primary \| #[0-9a-f]+ \| #[0-9a-f]+ \|/);
  });

  it('should replace a global tag with a name and value table without a heading', () => {
    const markdown = renderTokenTagsAsMarkdown('<SpacingTokens />');

    expect(markdown).toMatch(/^\| Token \| Value \|\n\| --- \| --- \|\n/);
    expect(markdown).toContain('| space-700 | 1rem (16px) |');
  });

  it('should render typography for each breakpoint', () => {
    expect(renderTokenTagsAsMarkdown('<TypographyTokens />')).toContain('| Token | Mobile | Tablet | Desktop |');
  });

  it('should escape pipes in values', () => {
    jest
      .spyOn(TOKEN_TAGS, 'GridTokens')
      .mockReturnValue([
        { id: 'grid', tokens: [{ kind: 'single', name: 'grid-x', category: 'grid', value: 'a|b', cssValue: 'a|b' }] },
      ]);

    expect(renderTokenTagsAsMarkdown('<GridTokens />')).toContain('| grid-x | a\\|b |');
  });

  it('should leave unknown tags and inline tags unchanged', () => {
    const source = '<Unknown />\n\nText <SpacingTokens /> inline.';

    expect(renderTokenTagsAsMarkdown(source)).toBe(source);
  });
});
