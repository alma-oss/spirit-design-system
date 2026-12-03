import { type TokenSection } from '@local/domains/tokens';
import { getBaseColors, parseColorPalette, toColorPaletteData, toColorScales } from '../parseColorPalette';

const SOURCE = `---
title: Color Palette
cover: [Purple, Red]
descriptions:
  Purple: Brand color.
---

First paragraph.

Second paragraph.

<ColorPalette />

## Alpha

Transparent shades.

<ColorPalette group="alpha" />

[

Theme Tokens

See how Theme Tokens work

](/design/theme-tokens/themes)
`;

const section = (title: string, steps: [number, string][]): TokenSection => ({
  id: title.toLowerCase(),
  title,
  tokens: steps.map(([step, value]) => ({
    kind: 'single',
    name: `${title.toLowerCase()}-${step}`,
    category: 'palette',
    value,
    cssValue: value,
  })),
});

const SOLID = [
  section('Purple', [
    [100, '#f8f6ff'],
    [1000, '#7847ff'],
  ]),
  section('Red', [[1000, '#e40000']]),
];
const ALPHA = [
  section('Alpha-dark', [
    [0, 'rgba(26,27,27,0)'],
    [1000, 'rgba(26,27,27,0.5)'],
  ]),
];

describe('parseColorPalette', () => {
  const source = parseColorPalette(SOURCE);

  it('should read the title and the intro paragraphs', () => {
    expect(source.title).toBe('Color Palette');
    expect(source.intro).toEqual(['First paragraph.', 'Second paragraph.']);
  });

  it('should read the cover and the descriptions from the frontmatter', () => {
    expect(source.cover).toEqual(['Purple', 'Red']);
    expect(source.descriptions).toEqual({ Purple: 'Brand color.' });
  });

  it('should read the description of the Alpha group and skip components and link blocks', () => {
    expect(source.alphaDescription).toBe('Transparent shades.');
  });

  it('should return an empty source for an empty source', () => {
    expect(parseColorPalette('')).toEqual({
      title: '',
      intro: [],
      alphaDescription: '',
      cover: [],
      descriptions: {},
    });
  });
});

describe('toColorScales', () => {
  const scales = toColorScales(SOLID, ALPHA, 'Transparent shades.');

  it('should read the shades of a scale from the step of its tokens', () => {
    expect(scales[0]).toEqual({
      name: 'Purple',
      slug: 'purple',
      shades: [
        { shade: '100', value: '#f8f6ff' },
        { shade: '1000', value: '#7847ff' },
      ],
    });
  });

  it('should put the transparent scales into the Alpha group', () => {
    expect(scales[2]).toEqual({
      name: 'Alpha-dark',
      slug: 'alpha-dark',
      group: { name: 'Alpha', description: 'Transparent shades.' },
      shades: [
        { shade: '0', value: 'rgba(26,27,27,0)' },
        { shade: '1000', value: 'rgba(26,27,27,0.5)' },
      ],
    });
  });
});

describe('getBaseColors', () => {
  it('should return the 1000 shade of every solid scale', () => {
    expect(getBaseColors({ scales: toColorScales(SOLID, ALPHA) })).toEqual([
      { shade: 'Purple', value: '#7847ff' },
      { shade: 'Red', value: '#e40000' },
    ]);
  });
});

describe('toColorPaletteData', () => {
  const source = parseColorPalette(SOURCE);
  const data = toColorPaletteData({ ...source, scales: toColorScales(SOLID, ALPHA, source.alphaDescription) });

  it('should take the description from the first paragraph and the colors of the cover from the base colors', () => {
    expect(data.description).toBe('First paragraph.');
    expect(data.coverColors).toEqual(['#7847ff', '#e40000']);
  });

  it('should start with the card of the base colors, followed by a card for every solid scale', () => {
    expect(data.cards.map(({ title }) => title)).toEqual(['Color Palette', 'Purple', 'Red', 'Alpha']);
    expect(data.cards[0]).toEqual({
      title: 'Color Palette',
      description: 'Second paragraph.',
      groups: [
        {
          colors: [
            { shade: 'Purple', value: '#7847ff' },
            { shade: 'Red', value: '#e40000' },
          ],
        },
      ],
    });
    expect(data.cards[1]).toMatchObject({ id: 'purple', description: 'Brand color.' });
  });

  it('should put the transparent scales into one card as subgroups', () => {
    expect(data.cards[3]).toEqual({
      id: 'alpha',
      title: 'Alpha',
      description: 'Transparent shades.',
      groups: [expect.objectContaining({ title: 'Alpha-dark', id: 'alpha-dark', namePrefix: 'Alpha-dark' })],
    });
  });
});
