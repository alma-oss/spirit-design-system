import { parseFontReplacements, parseTokenSources } from '../tokens';

const CONFIG_PATH = 'spirit.config.json';

describe('parseTokenSources', () => {
  const load = async (tokens: unknown) => parseTokenSources({ tokens }, CONFIG_PATH);

  it('should return an empty list without tokens or targets', async () => {
    await expect(load(undefined)).resolves.toEqual([]);
    await expect(load({ fontReplacements: [] })).resolves.toEqual([]);
  });

  it('should reject a config that is not an object', () => {
    expect(() => parseTokenSources([], CONFIG_PATH)).toThrow('must contain a JSON object');
  });

  it('should read targets with all optional fields', async () => {
    const source = {
      fileKey: 'abc_123-X',
      brand: 'Product',
      out: 'src/tokens',
      fontReplacements: [{ search: 'Inter', replace: 'General Sans' }],
      branch: 'chore/tokens-{slug}',
      commitMessage: 'chore(tokens): sync {brand} tokens',
      pullRequestTitle: 'Chore(tokens): Sync {brand} tokens',
    };

    await expect(load({ targets: [source] })).resolves.toEqual([source]);
  });

  it.each([
    ['tokens is not an object', [], '"tokens" must be an object'],
    ['targets is not an array', { targets: {} }, '"tokens.targets" must be an array'],
    ['a target is not an object', { targets: ['x'] }, '"tokens.targets[0]" must be an object'],
    ['fileKey is missing', { targets: [{ brand: 'B', out: 'o' }] }, '"tokens.targets[0].fileKey" must be a non-empty'],
    [
      'fileKey is invalid',
      { targets: [{ fileKey: 'a b', brand: 'B', out: 'o' }] },
      '"tokens.targets[0].fileKey" must be a valid Figma file key',
    ],
    [
      'brand is empty',
      { targets: [{ fileKey: 'k', brand: ' ', out: 'o' }] },
      '"tokens.targets[0].brand" must be a non',
    ],
    [
      'out is absolute',
      { targets: [{ fileKey: 'k', brand: 'B', out: '/abs' }] },
      '"tokens.targets[0].out" must be a relative path',
    ],
    [
      'out contains ..',
      { targets: [{ fileKey: 'k', brand: 'B', out: '../x' }] },
      '"tokens.targets[0].out" must not contain',
    ],
    [
      'out contains a Windows drive',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'C:/x' }] },
      '"tokens.targets[0].out" must contain only safe characters',
    ],
    [
      'a template has an unknown placeholder',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'o', branch: 'x-{nope}' }] },
      'unknown placeholder {nope}',
    ],
    [
      'fontReplacements is invalid',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'o', fontReplacements: [{ search: '(', replace: 'x' }] }] },
      'tokens.targets[0].fontReplacements[0].search" is not a valid regular expression',
    ],
    [
      'a target is duplicated',
      {
        targets: [
          { fileKey: 'k', brand: 'B', out: 'o' },
          { fileKey: 'k', brand: 'B', out: 'o' },
        ],
      },
      'duplicates an earlier target',
    ],
  ])('should reject a config when %s', async (_name, tokens, message) => {
    await expect(load(tokens)).rejects.toThrow(message);
  });

  it('should allow the same file key for different brands', async () => {
    await expect(
      load({
        targets: [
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
