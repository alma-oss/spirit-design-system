import { ROOT_CONFIG_FILE } from '@alma-oss/spirit-exporter-shared/config';
import {
  createGitHubApp,
  listAppRepositories,
  type GitHubAppLike,
  type ListedRepository,
} from '@alma-oss/spirit-exporter-shared/github';

import { discoverFileKeys, discoverPublishTargets, discoverSyncTargets } from '../discover';

const createRepository = (overrides: Partial<ListedRepository> = {}): ListedRepository => ({
  archived: false,
  defaultBranch: 'main',
  disabled: false,
  name: 'spirit-design-system',
  owner: 'alma-oss',
  token: 'token',
  ...overrides,
});

const TEST_REF = 'a'.repeat(40);
const configFile = (contents: string, configPath = ROOT_CONFIG_FILE) => ({
  contents,
  path: configPath,
  ref: TEST_REF,
});

const optedInConfig = JSON.stringify({
  assets: {
    fileKey: 'figma-file',
    targets: [
      { brand: 'Spirit', out: 'packages/icons/src/svg', assets: ['icons'] },
      { brand: 'Jobs', out: 'libs/design-icons/jobs.cz/svg', assets: ['icons', 'benefit-icons'] },
    ],
  },
});

describe('discoverSyncTargets', () => {
  it('emits one matrix entry per opted-in target', async () => {
    const messages: string[] = [];

    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      log: (message) => messages.push(message),
      readConfigFile: async () => configFile(optedInConfig),
    });

    expect(result.include).toEqual([
      {
        base: 'main',
        branch: 'chore/figma-icons-sync-spirit-design-system-packages-icons-src-svg',
        brand: 'Spirit',
        commitMessage: 'chore(icons): sync Spirit icons from Figma',
        configFile: ROOT_CONFIG_FILE,
        out: 'packages/icons/src/svg',
        owner: 'alma-oss',
        ref: TEST_REF,
        repo: 'spirit-design-system',
        slug: 'spirit-design-system-packages-icons-src-svg',
        title: 'Chore(icons): Sync Spirit icons from Figma',
      },
      {
        base: 'main',
        branch: 'chore/figma-icons-sync-spirit-design-system-libs-design-icons-jobs-cz-svg',
        brand: 'Jobs',
        commitMessage: 'chore(icons): sync Jobs icons from Figma',
        configFile: ROOT_CONFIG_FILE,
        out: 'libs/design-icons/jobs.cz/svg',
        owner: 'alma-oss',
        ref: TEST_REF,
        repo: 'spirit-design-system',
        slug: 'spirit-design-system-libs-design-icons-jobs-cz-svg',
        title: 'Chore(icons): Sync Jobs icons from Figma',
      },
    ]);
    expect(messages).toEqual([]);
  });

  it('parses a static TypeScript config and records its filename in the matrix', async () => {
    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      readConfigFile: async () =>
        configFile(
          "export default { assets: { fileKey: 'figma-file', targets: [{ brand: 'Jobs', out: 'svg', assets: ['icons'] }] } };",
          'spirit.config.ts',
        ),
    });

    expect(result.include).toHaveLength(1);
    expect(result.include[0]).toMatchObject({
      brand: 'Jobs',
      configFile: 'spirit.config.ts',
      out: 'svg',
    });
  });

  it('skips archived, disabled, unauthenticated, unmatched, and invalid repositories', async () => {
    const messages: string[] = [];
    const read: string[] = [];

    const result = await discoverSyncTargets({
      fileKey: 'figma-file',
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'archived', archived: true });
        yield createRepository({ name: 'disabled', disabled: true });
        yield createRepository({ name: 'no-token', token: '' });
        yield createRepository({ name: 'missing' });
        yield createRepository({ name: 'invalid-json' });
        yield createRepository({ name: 'invalid-shape' });
        yield createRepository({ name: 'invalid-primitive' });
        yield createRepository({ name: 'tokens-only' });
        yield createRepository({ name: 'other-file' });
        yield createRepository({ name: 'incomplete' });
      },
      log: (message) => messages.push(message),
      readConfigFile: async (repository) => {
        read.push(repository.name);

        if (repository.name === 'missing') {
          return null;
        }

        if (repository.name === 'invalid-json') {
          return configFile('{');
        }

        if (repository.name === 'invalid-shape') {
          return configFile('[]');
        }

        if (repository.name === 'invalid-primitive') {
          return configFile('"not-an-object"');
        }

        if (repository.name === 'tokens-only') {
          return configFile('{"tokens":{"out":"src/scss"}}');
        }

        if (repository.name === 'other-file') {
          return configFile(
            '{"assets":{"fileKey":"other","targets":[{"brand":"Jobs","out":"svg","assets":["icons"]}]}}',
          );
        }

        if (repository.name === 'incomplete') {
          return configFile(
            JSON.stringify({
              assets: {
                fileKey: 'figma-file',
                targets: [
                  null,
                  1,
                  { brand: 1, out: 2, assets: 'icons' },
                  { brand: ' ', out: 'svg', assets: ['icons'] },
                  { brand: 'Jobs', out: 'svg', assets: [] },
                ],
              },
            }),
          );
        }

        throw new Error(`Unexpected repository fixture: ${repository.name}`);
      },
    });

    expect(result.include).toEqual([]);
    expect(read).toEqual([
      'missing',
      'invalid-json',
      'invalid-shape',
      'invalid-primitive',
      'tokens-only',
      'other-file',
      'incomplete',
    ]);
    expect(messages.join('\n')).toContain('archived or disabled');
    expect(messages.join('\n')).toContain('installation token was not available');
    expect(messages.join('\n')).toContain('no supported Spirit configuration');
    expect(messages.join('\n')).toContain('contains invalid static configuration');
    expect(messages.join('\n')).toContain('must contain a JSON object');
    expect(messages.join('\n')).toContain('must be an object');
    expect(messages.join('\n')).toContain('no assets configuration');
    expect(messages.join('\n')).toContain('fileKey does not match');
  });

  it('skips repositories whose config cannot be fetched and continues discovery', async () => {
    const messages: string[] = [];

    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'broken' });
        yield createRepository({ name: 'healthy' });
      },
      log: (message) => messages.push(message),
      readConfigFile: async (repository) => {
        if (repository.name === 'broken') {
          throw new Error('Unable to read spirit.config.json from the repository (500).');
        }

        return configFile(optedInConfig);
      },
    });

    expect(result.include.map((target) => target.repo)).toEqual(['healthy', 'healthy']);
    expect(messages).toEqual([
      'Skipping alma-oss/broken: Unable to read spirit.config.json from the repository (500).',
    ]);
  });

  it('redacts fetch failures while skipping a repository', async () => {
    const messages: string[] = [];

    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'private-repository', owner: 'private-owner' });
      },
      log: (message) => messages.push(message),
      readConfigFile: async () => {
        throw new Error('Unable to read spirit.config.json from private-owner/private-repository (500).');
      },
      redact: true,
    });

    expect(result.include).toEqual([]);
    expect(messages).toEqual(['Skipping repository: unable to read Spirit configuration.']);
    expect(messages.join('\n')).not.toMatch(/private-(owner|repository)/);
  });

  it('redacts repository and config metadata from skip logs', async () => {
    const messages: string[] = [];

    await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'private-repository', owner: 'private-owner' });
      },
      log: (message) => messages.push(message),
      readConfigFile: async () => configFile('{"private-secret":'),
      redact: true,
    });

    expect(messages).toEqual(['Skipping repository: spirit.config.json contains invalid static configuration.']);
    expect(messages.join('\n')).not.toMatch(/private-(owner|repository|secret)/);
  });

  it('redacts invalid resolved Git templates', async () => {
    const messages: string[] = [];

    await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'private-repository', owner: 'private-owner' });
      },
      log: (message) => messages.push(message),
      readConfigFile: async () =>
        configFile(
          JSON.stringify({
            assets: {
              branch: '../private-branch',
              fileKey: 'figma-file',
              targets: [{ assets: ['icons'], brand: 'Private Brand', out: 'private-output' }],
            },
          }),
        ),
      redact: true,
    });

    expect(messages).toEqual(['Skipping repository: invalid Git template configuration.']);
  });

  it('requires GitHub App credentials when listing repositories by default', async () => {
    await expect(discoverSyncTargets()).rejects.toThrow(/GH_APP_CLIENT_ID and GH_APP_PRIVATE_KEY are required/);
    await expect(discoverSyncTargets({ appId: ' ', privateKey: 'key' })).rejects.toThrow(
      /GH_APP_CLIENT_ID and GH_APP_PRIVATE_KEY are required/,
    );
  });

  it('lists repositories from a GitHub App and reads their configs', async () => {
    const app: GitHubAppLike = {
      eachRepository: {
        iterator: async function* iterator() {
          yield {
            octokit: {
              auth: async () => ({ token: 'installation-token' }),
            },
            repository: {
              archived: false,
              default_branch: 'main',
              name: 'icons-consumer',
              owner: { login: 'almacareer' },
            },
          };
          yield {
            octokit: {
              auth: async () => ({}),
            },
            repository: {
              default_branch: 'develop',
              disabled: true,
              name: 'disabled-repo',
              owner: { login: 'almacareer' },
            },
          };
          yield {
            octokit: {
              auth: async () => 'token',
            },
            repository: {
              default_branch: 'main',
              name: 'string-auth',
              owner: { login: 'almacareer' },
            },
          };
        },
      },
    };
    const repositories: ListedRepository[] = [];

    for await (const repository of listAppRepositories(app)) {
      repositories.push(repository);
    }

    expect(repositories).toEqual([
      {
        archived: false,
        defaultBranch: 'main',
        disabled: false,
        name: 'icons-consumer',
        owner: 'almacareer',
        token: 'installation-token',
      },
      {
        archived: false,
        defaultBranch: 'develop',
        disabled: true,
        name: 'disabled-repo',
        owner: 'almacareer',
        token: '',
      },
      {
        archived: false,
        defaultBranch: 'main',
        disabled: false,
        name: 'string-auth',
        owner: 'almacareer',
        token: '',
      },
    ]);

    const result = await discoverSyncTargets({
      appId: 'client-id',
      createApp: (appId, privateKey) => {
        expect(appId).toBe('client-id');
        expect(privateKey).toBe('private-key');

        return app;
      },
      privateKey: 'private-key',
      readConfigFile: async () =>
        configFile('{"assets":{"fileKey":"figma-file","targets":[{"brand":"Jobs","out":"svg","assets":["icons"]}]}}'),
    });

    expect(result.include).toHaveLength(1);
    expect(result.include[0].repo).toBe('icons-consumer');
  });

  it('resolves assets-level templates and per-target overrides', async () => {
    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository({ name: 'platform-frontends', owner: 'almacareer' });
      },
      readConfigFile: async () =>
        configFile(
          JSON.stringify({
            assets: {
              fileKey: 'figma-file',
              branch: 'chore/figma-icons-sync-{slug}',
              commitMessage: 'chore(icons): sync {brand} icons from Figma',
              pullRequestTitle: 'chore(icons): sync {brand} icons from Figma',
              targets: [
                {
                  brand: 'Práce',
                  out: 'libs/design-icons/prace.cz/svg',
                  assets: ['icons'],
                },
                {
                  brand: 'Jobs',
                  out: 'libs/design-icons/jobs.cz/svg',
                  assets: ['icons'],
                  commitMessage: 'chore(jobs-icons): sync icons from Figma',
                },
              ],
            },
          }),
        ),
    });

    expect(result.include).toEqual([
      {
        base: 'main',
        branch: 'chore/figma-icons-sync-platform-frontends-libs-design-icons-prace-cz-svg',
        brand: 'Práce',
        commitMessage: 'chore(icons): sync Práce icons from Figma',
        configFile: ROOT_CONFIG_FILE,
        out: 'libs/design-icons/prace.cz/svg',
        owner: 'almacareer',
        ref: TEST_REF,
        repo: 'platform-frontends',
        slug: 'platform-frontends-libs-design-icons-prace-cz-svg',
        title: 'chore(icons): sync Práce icons from Figma',
      },
      {
        base: 'main',
        branch: 'chore/figma-icons-sync-platform-frontends-libs-design-icons-jobs-cz-svg',
        brand: 'Jobs',
        commitMessage: 'chore(jobs-icons): sync icons from Figma',
        configFile: ROOT_CONFIG_FILE,
        out: 'libs/design-icons/jobs.cz/svg',
        owner: 'almacareer',
        ref: TEST_REF,
        repo: 'platform-frontends',
        slug: 'platform-frontends-libs-design-icons-jobs-cz-svg',
        title: 'chore(icons): sync Jobs icons from Figma',
      },
    ]);
  });

  it('slugifies interpolated brand and out values in resolved branches', async () => {
    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      readConfigFile: async () =>
        configFile(
          JSON.stringify({
            assets: {
              fileKey: 'figma-file',
              branch: 'sync/{brand}/{out}',
              targets: [{ brand: 'Práce', out: 'libs/design-icons/prace.cz/svg', assets: ['icons'] }],
            },
          }),
        ),
    });

    expect(result.include[0]?.branch).toBe('sync/Pr-ce/libs-design-icons-prace-cz-svg');
  });

  it('skips a repository when a resolved branch is not a safe git ref', async () => {
    const messages: string[] = [];

    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      log: (message) => messages.push(message),
      readConfigFile: async () =>
        configFile(
          JSON.stringify({
            assets: {
              fileKey: 'figma-file',
              branch: '../{slug}',
              targets: [{ brand: 'Spirit', out: 'svg', assets: ['icons'] }],
            },
          }),
        ),
    });

    expect(result.include).toEqual([]);
    expect(messages.join('\n')).toContain('not a safe git ref');
  });

  it('skips a repository when resolved branches are not unique', async () => {
    const messages: string[] = [];

    const result = await discoverSyncTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      log: (message) => messages.push(message),
      readConfigFile: async () =>
        configFile(
          JSON.stringify({
            assets: {
              fileKey: 'figma-file',
              branch: 'chore/figma-icons-sync',
              targets: [
                { brand: 'Spirit', out: 'packages/icons/src/svg', assets: ['icons'] },
                { brand: 'Jobs', out: 'libs/design-icons/jobs.cz/svg', assets: ['icons'] },
              ],
            },
          }),
        ),
    });

    expect(result.include).toEqual([]);
    expect(messages.join('\n')).toContain('resolved git branches are not unique');
  });

  it.each(['../outside', '/absolute/path'])(
    'skips repository output paths rejected by synchronization: %s',
    async (out) => {
      const messages: string[] = [];

      const result = await discoverSyncTargets({
        listRepositories: async function* listRepositories() {
          yield createRepository();
        },
        log: (message) => messages.push(message),
        readConfigFile: async () =>
          configFile(
            JSON.stringify({
              assets: {
                fileKey: 'figma-file',
                targets: [{ brand: 'Spirit', out, assets: ['icons'] }],
              },
            }),
          ),
      });

      expect(result.include).toEqual([]);
      expect(messages.join('\n')).toMatch(/relative path|must not contain/);
    },
  );

  it('uses an empty repository list without reading configs', async () => {
    await expect(
      discoverSyncTargets({
        listRepositories: async function* listRepositories() {
          yield* [];
        },
      }),
    ).resolves.toEqual({ include: [] });
  });

  it('rejects a fleet matrix larger than 128 targets', async () => {
    await expect(
      discoverSyncTargets({
        listRepositories: async function* listRepositories() {
          yield createRepository();
        },
        readConfigFile: async () =>
          configFile(
            JSON.stringify({
              assets: {
                fileKey: 'figma-file',
                targets: Array.from({ length: 129 }, (_, index) => ({
                  assets: ['icons'],
                  brand: `Brand-${index}`,
                  out: `svg/${index}`,
                })),
              },
            }),
          ),
      }),
    ).rejects.toThrow('Discovered 129 asset sync targets, exceeding the limit of 128 per run.');
  });

  it('reads multiple repositories concurrently and keeps listing order', async () => {
    let inFlight = 0;
    let maxInFlight = 0;
    const names = ['repo-a', 'repo-b', 'repo-c', 'repo-d', 'repo-e'];

    const result = await discoverSyncTargets({
      concurrency: 3,
      listRepositories: async function* listRepositories() {
        for (const name of names) {
          yield createRepository({ name });
        }
      },
      readConfigFile: async (repository) => {
        inFlight += 1;
        maxInFlight = Math.max(maxInFlight, inFlight);
        await new Promise((resolve) => {
          setTimeout(resolve, 20);
        });
        inFlight -= 1;

        return configFile(
          JSON.stringify({
            assets: {
              fileKey: 'figma-file',
              targets: [{ brand: repository.name, out: 'svg', assets: ['icons'] }],
            },
          }),
        );
      },
    });

    expect(maxInFlight).toBe(3);
    expect(result.include.map((target) => target.repo)).toEqual(names);
  });

  it('creates a GitHub App with the provided constructor', () => {
    const AppMock = jest.fn().mockImplementation(() => ({
      eachRepository: {
        iterator: async function* iterator() {
          yield* [];
        },
      },
    }));

    createGitHubApp('id', 'key', AppMock as never);

    expect(AppMock).toHaveBeenCalledWith({ appId: 'id', privateKey: 'key' });

    try {
      createGitHubApp('id', '-----BEGIN PRIVATE KEY-----\n-----END PRIVATE KEY-----');
    } catch {
      // Invalid keys are still enough to cover the default App constructor.
    }
  });
});

describe('discoverPublishTargets', () => {
  const combinedConfig = JSON.stringify({
    assets: {
      fileKey: 'assets-file',
      targets: [{ brand: 'Spirit', out: 'packages/icons/src/svg', assets: ['icons'] }],
    },
    tokens: {
      targets: [
        { fileKey: 'tokens-file', brand: 'Spirit', out: 'packages/design-tokens/src' },
        { fileKey: 'other-file', brand: 'Other', out: 'other/tokens', branch: 'tokens/{slug}' },
      ],
    },
  });

  const discover = (contents: string, fileKey?: string, messages: string[] = []) =>
    discoverPublishTargets({
      fileKey,
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      log: (message) => messages.push(message),
      readConfigFile: async () => configFile(contents),
    });

  it('should read the config once and return assets and tokens targets', async () => {
    const readConfigFile = jest.fn(async () => configFile(combinedConfig));
    const result = await discoverPublishTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      readConfigFile,
    });

    expect(readConfigFile).toHaveBeenCalledTimes(1);
    expect(result.assets).toHaveLength(1);
    expect(result.tokens.map(({ brand, branch, commitMessage }) => ({ brand, branch, commitMessage }))).toEqual([
      {
        brand: 'Spirit',
        branch: 'chore/figma-tokens-sync-spirit-design-system-packages-design-tokens-src',
        commitMessage: 'chore(design-tokens): sync Spirit tokens from Figma',
      },
      {
        brand: 'Other',
        branch: 'tokens/spirit-design-system-other-tokens',
        commitMessage: 'chore(design-tokens): sync Other tokens from Figma',
      },
    ]);
  });

  it('should keep only the targets of the published file', async () => {
    const tokensOnly = await discover(combinedConfig, 'tokens-file');
    const assetsOnly = await discover(combinedConfig, 'assets-file');

    expect(tokensOnly.assets).toEqual([]);
    expect(tokensOnly.tokens.map(({ brand }) => brand)).toEqual(['Spirit']);
    expect(tokensOnly.tokens.map(({ fileKey }) => fileKey)).toEqual(['tokens-file']);
    expect(assetsOnly.assets).toHaveLength(1);
    expect(assetsOnly.tokens).toEqual([]);
  });

  it('should apply section-level tokens git templates before target overrides', async () => {
    const config = JSON.stringify({
      tokens: {
        branch: 'feature/figma-tokens-sync-{brand}',
        commitMessage: 'chore(tokens): sync {brand} tokens from Figma #UPDATE',
        pullRequestTitle: 'Chore(tokens): Sync {brand} tokens from Figma',
        targets: [
          { fileKey: 'tokens-file', brand: 'Prace', out: 'packages/design-tokens/prace.cz' },
          {
            fileKey: 'tokens-file',
            brand: 'Jobs',
            out: 'packages/design-tokens/jobs.cz',
            branch: 'override/{slug}',
          },
        ],
      },
    });
    const result = await discover(config, 'tokens-file');

    expect(
      result.tokens.map(({ brand, branch, commitMessage, title }) => ({ brand, branch, commitMessage, title })),
    ).toEqual([
      {
        brand: 'Prace',
        branch: 'feature/figma-tokens-sync-Prace',
        commitMessage: 'chore(tokens): sync Prace tokens from Figma #UPDATE',
        title: 'Chore(tokens): Sync Prace tokens from Figma',
      },
      {
        brand: 'Jobs',
        branch: 'override/spirit-design-system-packages-design-tokens-jobs-cz',
        commitMessage: 'chore(tokens): sync Jobs tokens from Figma #UPDATE',
        title: 'Chore(tokens): Sync Jobs tokens from Figma',
      },
    ]);
  });

  it('should skip a repository when a section-level tokens template is invalid', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      tokens: {
        branch: 'feature/{nope}',
        targets: [{ fileKey: 'tokens-file', brand: 'Spirit', out: 'tokens' }],
      },
    });

    await expect(discover(config, 'tokens-file', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages.join('\n')).toContain('unknown placeholder {nope}');
  });

  it('should sync nothing for a file key no repository configures', async () => {
    const messages: string[] = [];

    await expect(discover(combinedConfig, 'unknown-file', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toContain(
      'Skipping alma-oss/spirit-design-system: fileKey does not match the published Figma file.',
    );
    expect(messages).toContain(
      'Skipping alma-oss/spirit-design-system: no token target matches the published Figma file.',
    );
  });

  it('should skip a config without assets or tokens', async () => {
    const messages: string[] = [];

    await expect(discover(JSON.stringify({}), undefined, messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toEqual(['Skipping alma-oss/spirit-design-system: no assets or tokens configuration.']);
  });

  it('should ignore an unrelated tokens section without targets', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({ tokens: { fontReplacements: [] } });

    await expect(discover(config, 'file', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toEqual([]);
  });

  it('should keep assets targets when the tokens section is invalid', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      assets: { fileKey: 'assets-file', targets: [{ brand: 'Spirit', out: 'svg', assets: ['icons'] }] },
      tokens: { targets: [{ fileKey: 'x' }] },
    });
    const result = await discover(config, undefined, messages);

    expect(result.assets).toHaveLength(1);
    expect(result.tokens).toEqual([]);
    expect(messages.join('\n')).toContain('tokens.targets[0].brand');
  });

  it('should skip a repository when assets and tokens resolve to the same branch', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      assets: {
        fileKey: 'shared-file',
        targets: [{ brand: 'Spirit', out: 'svg', assets: ['icons'], branch: 'chore/figma-sync' }],
      },
      tokens: {
        targets: [{ fileKey: 'shared-file', brand: 'Spirit', out: 'tokens', branch: 'chore/figma-sync' }],
      },
    });

    await expect(discover(config, 'shared-file', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toContain(
      'Skipping alma-oss/spirit-design-system: resolved git branches are not unique across assets and tokens.',
    );
  });

  it('should skip a repository when assets and tokens have overlapping output directories', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      assets: {
        fileKey: 'shared-file',
        targets: [{ brand: 'Spirit', out: 'generated', assets: ['icons'], branch: 'chore/assets' }],
      },
      tokens: {
        targets: [{ fileKey: 'shared-file', brand: 'Spirit', out: 'generated/tokens', branch: 'chore/tokens' }],
      },
    });

    await expect(discover(config, 'shared-file', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toContain(
      'Skipping alma-oss/spirit-design-system: resolved output directories overlap across assets and tokens.',
    );
  });

  it.each(['assets-file', 'tokens-file'])(
    'should skip a repository whose other-file outputs overlap when %s is published',
    async (publishedFile) => {
      const messages: string[] = [];
      const config = JSON.stringify({
        assets: {
          fileKey: 'assets-file',
          targets: [{ brand: 'Spirit', out: 'tokens/icons', assets: ['icons'], branch: 'chore/assets' }],
        },
        tokens: {
          targets: [{ fileKey: 'tokens-file', brand: 'Spirit', out: 'tokens', branch: 'chore/tokens' }],
        },
      });

      await expect(discover(config, publishedFile, messages)).resolves.toEqual({ assets: [], tokens: [] });
      expect(messages).toContain(
        'Skipping alma-oss/spirit-design-system: resolved output directories overlap across assets and tokens.',
      );
    },
  );

  it('should keep targets of different files that share a brand, each on its own branch', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      tokens: {
        targets: [
          { fileKey: 'file-a', brand: 'Spirit', out: 'a' },
          { fileKey: 'file-b', brand: 'Spirit', out: 'b' },
        ],
      },
    });
    const result = await discover(config, 'file-a', messages);

    expect(result.tokens.map(({ fileKey, out }) => ({ fileKey, out }))).toEqual([{ fileKey: 'file-a', out: 'a' }]);
    expect(messages).toEqual([]);

    const all = await discover(config);

    expect(new Set(all.tokens.map(({ branch }) => branch)).size).toBe(2);
  });

  it('should skip a repository whose token targets explicitly resolve to the same branch', async () => {
    const messages: string[] = [];
    const config = JSON.stringify({
      tokens: {
        targets: [
          { fileKey: 'file-a', brand: 'Spirit', out: 'a', branch: 'chore/tokens' },
          { fileKey: 'file-b', brand: 'Spirit', out: 'b', branch: 'chore/tokens' },
        ],
      },
    });

    await expect(discover(config, 'file-a', messages)).resolves.toEqual({ assets: [], tokens: [] });
    expect(messages).toContain('Skipping alma-oss/spirit-design-system: resolved git branches are not unique.');
  });

  it('should redact an invalid tokens section', async () => {
    const messages: string[] = [];

    await discoverPublishTargets({
      listRepositories: async function* listRepositories() {
        yield createRepository();
      },
      log: (message) => messages.push(message),
      readConfigFile: async () => configFile(JSON.stringify({ tokens: { targets: 'x' } })),
      redact: true,
    });

    expect(messages).toEqual(['Skipping repository: invalid tokens configuration.']);
  });

  it('should reject a fleet larger than the target limit', async () => {
    const sources = Array.from({ length: 129 }, (_value, index) => ({
      fileKey: 'file',
      brand: `Brand ${index}`,
      out: `tokens/${index}`,
    }));

    await expect(discover(JSON.stringify({ tokens: { targets: sources } }))).rejects.toThrow(
      'Discovered 129 token sync targets, exceeding the limit of 128 per run.',
    );
  });
});

describe('discoverFileKeys', () => {
  const keys = (...contents: string[]) =>
    discoverFileKeys({
      listRepositories: async function* listRepositories() {
        for (const [index] of contents.entries()) {
          yield createRepository({ name: `repo-${index}` });
        }
      },
      readConfigFile: (() => {
        let call = 0;

        return async () => {
          call += 1;

          return configFile(contents[call - 1]);
        };
      })(),
    });

  it('should collect the unique file keys of assets and tokens sections', async () => {
    const combined = JSON.stringify({
      assets: { fileKey: 'assets-file', targets: [{ brand: 'Spirit', out: 'svg', assets: ['icons'] }] },
      tokens: {
        targets: [
          { fileKey: 'tokens-file', brand: 'A', out: 'a' },
          { fileKey: 'tokens-file', brand: 'B', out: 'b' },
        ],
      },
    });
    const tokensOnly = JSON.stringify({ tokens: { targets: [{ fileKey: 'other-file', brand: 'A', out: 'a' }] } });

    await expect(keys(combined, tokensOnly)).resolves.toEqual(['assets-file', 'other-file', 'tokens-file']);
  });

  it('should ignore invalid sections', async () => {
    const invalid = JSON.stringify({ assets: { fileKey: '' }, tokens: { targets: 'x' } });

    await expect(keys(invalid, JSON.stringify({}))).resolves.toEqual([]);
  });
});
