import { fetchThemeTokens } from '../themeTokensRepository';

describe('fetchThemeTokens', () => {
  it('should list the color tokens with their value in every theme', () => {
    const tokens = fetchThemeTokens(
      {
        textPrimary: 'var(--spirit-color-text-primary)',
        accent01BorderBasic: 'var(--spirit-color-accent-01-border-basic)',
        spaceLarge: '2rem',
        shadow100: 'var(--spirit-shadow-100)',
        themes: {},
      },
      [
        { label: 'Default', tokens: { textPrimary: '#202020', accent01BorderBasic: '#d80090' } },
        { label: 'On Brand', tokens: { textPrimary: '#ffffff', accent01BorderBasic: '#8d005e' } },
      ],
    );

    expect(tokens).toEqual([
      { name: 'text-primary', values: ['#202020', '#ffffff'] },
      { name: 'accent-01-border-basic', values: ['#d80090', '#8d005e'] },
    ]);
  });

  it('should skip a token that a theme does not have', () => {
    const tokens = fetchThemeTokens({ textPrimary: 'var(--spirit-color-text-primary)' }, [
      { label: 'Default', tokens: { textPrimary: '#202020' } },
      { label: 'On Brand', tokens: {} },
    ]);

    expect(tokens).toEqual([]);
  });

  it('should read the tokens of the token package', () => {
    const tokens = fetchThemeTokens();

    expect(tokens.find(({ name }) => name === 'text-primary')?.values).toHaveLength(2);
  });
});
