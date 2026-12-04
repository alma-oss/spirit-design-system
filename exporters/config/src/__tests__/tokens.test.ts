import { parseFontReplacements, parseTokenSources } from '../tokens';

const CONFIG_PATH = 'spirit.config.json';

describe('parseTokenSources', () => {
  const load = async (tokens: unknown) => parseTokenSources({ tokens }, CONFIG_PATH);

  it('should return an empty list without tokens or sources', async () => {
    await expect(load(undefined)).resolves.toEqual([]);
    await expect(load({ fontReplacements: [] })).resolves.toEqual([]);
  });

  it('should reject a config that is not an object', () => {
    expect(() => parseTokenSources([], CONFIG_PATH)).toThrow('must contain a JSON object');
  });

  it('should read sources with all optional fields', async () => {
    const source = {
      fileKey: 'abc_123-X',
      brand: 'Product',
      out: 'src/tokens',
      fontReplacements: [{ search: 'Inter', replace: 'General Sans' }],
      branch: 'chore/tokens-{slug}',
      commitMessage: 'chore(tokens): sync {brand} tokens',
      pullRequestTitle: 'Chore(tokens): Sync {brand} tokens',
    };

    await expect(load({ sources: [source] })).resolves.toEqual([source]);
  });

  it.each([
    ['tokens is not an object', [], '"tokens" must be an object'],
    ['sources is not an array', { sources: {} }, '"tokens.sources" must be an array'],
    ['a source is not an object', { sources: ['x'] }, '"tokens.sources[0]" must be an object'],
    ['fileKey is missing', { sources: [{ brand: 'B', out: 'o' }] }, '"tokens.sources[0].fileKey" must be a non-empty'],
    [
      'fileKey is invalid',
      { sources: [{ fileKey: 'a b', brand: 'B', out: 'o' }] },
      '"tokens.sources[0].fileKey" must be a valid Figma file key',
    ],
    [
      'brand is empty',
      { sources: [{ fileKey: 'k', brand: ' ', out: 'o' }] },
      '"tokens.sources[0].brand" must be a non',
    ],
    [
      'out is absolute',
      { sources: [{ fileKey: 'k', brand: 'B', out: '/abs' }] },
      '"tokens.sources[0].out" must be a relative path',
    ],
    [
      'out contains ..',
      { sources: [{ fileKey: 'k', brand: 'B', out: '../x' }] },
      '"tokens.sources[0].out" must not contain',
    ],
    [
      'out contains a Windows drive',
      { sources: [{ fileKey: 'k', brand: 'B', out: 'C:/x' }] },
      '"tokens.sources[0].out" must contain only safe characters',
    ],
    [
      'a template has an unknown placeholder',
      { sources: [{ fileKey: 'k', brand: 'B', out: 'o', branch: 'x-{nope}' }] },
      'unknown placeholder {nope}',
    ],
    [
      'fontReplacements is invalid',
      { sources: [{ fileKey: 'k', brand: 'B', out: 'o', fontReplacements: [{ search: '(', replace: 'x' }] }] },
      'tokens.sources[0].fontReplacements[0].search" is not a valid regular expression',
    ],
    [
      'a source is duplicated',
      {
        sources: [
          { fileKey: 'k', brand: 'B', out: 'o' },
          { fileKey: 'k', brand: 'B', out: 'o' },
        ],
      },
      'duplicates an earlier source',
    ],
  ])('should reject a config when %s', async (_name, tokens, message) => {
    await expect(load(tokens)).rejects.toThrow(message);
  });

  it('should allow the same file key for different brands', async () => {
    await expect(
      load({
        sources: [
          { fileKey: 'k', brand: 'A', out: 'a' },
          { fileKey: 'k', brand: 'B', out: 'b' },
        ],
      }),
    ).resolves.toHaveLength(2);
  });
});

describe('parseFontReplacements', () => {
  it('should skip the expression check for an empty search or replace', () => {
    const replacements = [{ search: '', replace: 'x' }];

    expect(parseFontReplacements(replacements, CONFIG_PATH, 'tokens.fontReplacements')).toEqual(replacements);
  });
});
