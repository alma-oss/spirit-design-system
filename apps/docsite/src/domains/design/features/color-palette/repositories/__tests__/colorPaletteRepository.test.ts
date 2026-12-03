import { fetchColorPalette } from '../colorPaletteRepository';

describe('fetchColorPalette', () => {
  it('should combine the Page with the color scales of the design tokens', async () => {
    const { title, description, coverColors, cards } = await fetchColorPalette();

    expect(title).toBe('Color Palette');
    expect(description).not.toBe('');
    expect(coverColors.length).toBeGreaterThan(0);
    expect(cards[0]?.title).toBe('Color Palette');
    expect(cards.at(-1)).toMatchObject({ id: 'alpha', title: 'Alpha' });
    expect(cards.at(-1)?.description).not.toBe('');
  });
});
