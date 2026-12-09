import { hasDisjointOutputPaths, parseTokenTargets, parseTokensGitTemplates } from '../tokens';

const CONFIG_PATH = 'spirit.config.json';

describe('parseTokensGitTemplates', () => {
  const load = (tokens: unknown) => parseTokensGitTemplates({ tokens }, CONFIG_PATH);

  it('should return an empty object without tokens or templates', () => {
    expect(load(undefined)).toEqual({});
    expect(load({ targets: [] })).toEqual({});
  });

  it('should read section-level git templates', () => {
    expect(
      load({
        branch: 'feature/figma-tokens-sync-{brand}',
        commitMessage: 'chore(tokens): sync {brand} tokens from Figma #UPDATE',
        pullRequestTitle: 'Chore(tokens): Sync {brand} tokens from Figma',
        targets: [{ fileKey: 'k', brand: 'B', out: 'o' }],
      }),
    ).toEqual({
      branch: 'feature/figma-tokens-sync-{brand}',
      commitMessage: 'chore(tokens): sync {brand} tokens from Figma #UPDATE',
      pullRequestTitle: 'Chore(tokens): Sync {brand} tokens from Figma',
    });
  });

  it('should reject a section template with an unknown placeholder', () => {
    expect(() => load({ branch: 'x-{nope}', targets: [] })).toThrow('unknown placeholder {nope}');
  });
});

describe('parseTokenTargets', () => {
  const load = async (tokens: unknown) => parseTokenTargets({ tokens }, CONFIG_PATH);

  it('should return an empty list without tokens or targets', async () => {
    await expect(load(undefined)).resolves.toEqual([]);
    await expect(load({ fontReplacements: [] })).resolves.toEqual([]);
  });

  it('should reject a config that is not an object', () => {
    expect(() => parseTokenTargets([], CONFIG_PATH)).toThrow('must contain a JSON object');
  });

  it('should read targets with all optional fields', async () => {
    const source = {
      fileKey: 'abc_123-X',
      brand: 'Product',
      out: 'src/tokens',
      branch: 'chore/tokens-{slug}',
      commitMessage: 'chore(tokens): sync {brand} tokens',
      pullRequestTitle: 'chore(tokens): sync {brand} tokens',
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
      'out is a Git metadata directory',
      { targets: [{ fileKey: 'k', brand: 'B', out: '.git' }] },
      '"tokens.targets[0].out" must not contain Git metadata directories',
    ],
    [
      'out is inside a Git metadata directory in another case',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'sub/.GIT/hooks' }] },
      '"tokens.targets[0].out" must not contain Git metadata directories',
    ],
    [
      'a template has an unknown placeholder',
      { targets: [{ fileKey: 'k', brand: 'B', out: 'o', branch: 'x-{nope}' }] },
      'unknown placeholder {nope}',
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
    [
      'an output directory is duplicated',
      {
        targets: [
          { fileKey: 'a', brand: 'A', out: 'tokens' },
          { fileKey: 'b', brand: 'B', out: 'tokens' },
        ],
      },
      'out" duplicates an earlier output directory',
    ],
    [
      'output directories overlap',
      {
        targets: [
          { fileKey: 'a', brand: 'A', out: 'tokens' },
          { fileKey: 'b', brand: 'B', out: 'tokens/nested' },
        ],
      },
      'out" directories must not overlap',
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

describe('hasDisjointOutputPaths', () => {
  it('should accept disjoint output directories', () => {
    expect(hasDisjointOutputPaths([{ out: 'a' }, { out: 'b' }])).toBe(true);
  });

  it('should reject equal or nested output directories', () => {
    expect(hasDisjointOutputPaths([{ out: 'a' }, { out: 'a' }])).toBe(false);
    expect(hasDisjointOutputPaths([{ out: 'a' }, { out: 'a/b' }])).toBe(false);
  });
});
