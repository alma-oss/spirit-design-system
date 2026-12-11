import { getBaseColors, parseColorPalette } from '../parseColorPalette';

const SOURCE = `---
title: Color Palette
---

First paragraph.

Second paragraph.

### Purple

light-on-brand / purple

100

#f8f6ff

1000

#7847ff

### Red

1000

#e40000

## Alpha

Transparent shades.

### Alpha-dark

light-on-brand / alpha-dark

0

rgba(26,27,27,0)

1000

rgba(26,27,27,0.5)

[

Theme Tokens

See how Theme Tokens work

](/design/theme-tokens/themes)
`;

describe('parseColorPalette', () => {
  const palette = parseColorPalette(SOURCE);

  it('should read the title and the intro paragraphs', () => {
    expect(palette.title).toBe('Color Palette');
    expect(palette.intro).toEqual(['First paragraph.', 'Second paragraph.']);
  });

  it('should read the shades of a scale and skip its caption', () => {
    expect(palette.scales[0]).toEqual({
      name: 'Purple',
      slug: 'purple',
      shades: [
        { shade: '100', value: '#f8f6ff' },
        { shade: '1000', value: '#7847ff' },
      ],
    });
  });

  it('should put scales under a level 2 heading into a group', () => {
    expect(palette.scales[2]).toEqual({
      name: 'Alpha-dark',
      slug: 'alpha-dark',
      group: { name: 'Alpha', description: 'Transparent shades.' },
      shades: [
        { shade: '0', value: 'rgba(26,27,27,0)' },
        { shade: '1000', value: 'rgba(26,27,27,0.5)' },
      ],
    });
  });

  it('should skip a link block', () => {
    expect(palette.scales).toHaveLength(3);
    expect(palette.scales.flatMap(({ shades }) => shades)).toHaveLength(5);
  });

  it('should return an empty palette for an empty source', () => {
    expect(parseColorPalette('')).toEqual({ title: '', intro: [], scales: [] });
  });
});

describe('getBaseColors', () => {
  it('should return the 1000 shade of every solid scale', () => {
    expect(getBaseColors(parseColorPalette(SOURCE))).toEqual([
      { shade: 'Purple', value: '#7847ff' },
      { shade: 'Red', value: '#e40000' },
    ]);
  });
});
