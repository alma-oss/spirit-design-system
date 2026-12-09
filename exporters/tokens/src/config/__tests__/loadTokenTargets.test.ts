import { parseTokenTargets } from '../loadTokenTargets';

describe('parseTokenTargets', () => {
  const configPath = '/repo/spirit.config.json';

  const load = async (tokens: unknown) => parseTokenTargets({ tokens }, configPath);

  it('should return an empty list without tokens or targets', async () => {
    await expect(load(undefined)).resolves.toEqual([]);
    await expect(load({ fontReplacements: [] })).resolves.toEqual([]);
  });

  it('should read targets with all optional fields', async () => {
    const fontReplacements = [{ search: 'Inter', replace: 'General Sans' }];
    const source = {
      fileKey: 'abc_123-X',
      brand: 'Product',
      out: 'src/tokens',
      font: { replacements: fontReplacements },
      branch: 'chore/tokens-{slug}',
      commitMessage: 'chore(tokens): sync {brand} tokens',
      pullRequestTitle: 'chore(tokens): sync {brand} tokens',
    };

    await expect(load({ targets: [source] })).resolves.toEqual([
      {
        fileKey: 'abc_123-X',
        brand: 'Product',
        out: 'src/tokens',
        fontReplacements,
        branch: 'chore/tokens-{slug}',
        commitMessage: 'chore(tokens): sync {brand} tokens',
        pullRequestTitle: 'chore(tokens): sync {brand} tokens',
      },
    ]);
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
      'font.replacements is invalid',
      {
        targets: [{ fileKey: 'k', brand: 'B', out: 'o', font: { replacements: [{ search: '(', replace: 'x' }] } }],
      },
      'tokens.targets[0].font.replacements[0].search" is not a valid regular expression',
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
