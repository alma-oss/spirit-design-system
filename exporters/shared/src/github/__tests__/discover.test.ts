import { inspectRepositories } from '../discover';
import type { ListedRepository } from '../app';

const repository = (overrides: Partial<ListedRepository> = {}): ListedRepository => ({
  archived: false,
  defaultBranch: 'main',
  disabled: false,
  name: 'repo',
  owner: 'org',
  token: 'token',
  ...overrides,
});

const repositories = (...items: ListedRepository[]) =>
  async function* list() {
    yield* items;
  };

const REF = 'a'.repeat(40);

describe('inspectRepositories', () => {
  it('should read the config of each repository once and pass it to the inspector', async () => {
    const readConfigFile = jest
      .fn()
      .mockResolvedValue({ contents: '{"tokens":{}}', path: 'spirit.config.json', ref: REF });
    const inspect = jest.fn(({ config, label }) => ({ config, label }));

    const results = await inspectRepositories(
      { listRepositories: repositories(repository()), readConfigFile },
      inspect,
    );

    expect(readConfigFile).toHaveBeenCalledTimes(1);
    expect(results).toEqual([{ config: { tokens: {} }, label: 'org/repo' }]);
  });

  it('should redact the label', async () => {
    const results = await inspectRepositories(
      {
        listRepositories: repositories(repository()),
        readConfigFile: async () => ({ contents: '{}', path: 'spirit.config.json', ref: REF }),
        redact: true,
      },
      ({ label }) => label,
    );

    expect(results).toEqual(['repository']);
  });

  it('should skip repositories that cannot be inspected', async () => {
    const log = jest.fn();
    const inspect = jest.fn();
    const readConfigFile = jest
      .fn()
      .mockRejectedValueOnce(new Error('boom'))
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ contents: 'not json {', path: 'spirit.config.json', ref: REF });

    await inspectRepositories(
      {
        listRepositories: repositories(
          repository({ name: 'archived', archived: true }),
          repository({ name: 'disabled', disabled: true }),
          repository({ name: 'no-token', token: '' }),
          repository({ name: 'unreadable' }),
          repository({ name: 'redacted' }),
          repository({ name: 'missing' }),
          repository({ name: 'invalid' }),
        ),
        log,
        readConfigFile,
      },
      inspect,
    );
    await inspectRepositories(
      {
        listRepositories: repositories(repository({ name: 'redacted' })),
        log,
        readConfigFile: async () => {
          throw new Error('boom');
        },
        redact: true,
      },
      inspect,
    );

    expect(inspect).not.toHaveBeenCalled();
    expect(log.mock.calls.map(([message]) => message)).toEqual([
      'Skipping org/archived: repository is archived or disabled.',
      'Skipping org/disabled: repository is archived or disabled.',
      'Skipping org/no-token: installation token was not available.',
      'Skipping org/unreadable: boom',
      'Skipping org/redacted: boom',
      'Skipping org/missing: no supported Spirit configuration.',
      'Skipping org/invalid: spirit.config.json contains invalid static configuration.',
      'Skipping repository: unable to read Spirit configuration.',
    ]);
  });

  it('should require GitHub App credentials when listing repositories by default', async () => {
    await expect(inspectRepositories({}, jest.fn())).rejects.toThrow(
      'GH_APP_CLIENT_ID and GH_APP_PRIVATE_KEY are required.',
    );
  });

  it('should list repositories from the GitHub App', async () => {
    const createApp = jest.fn().mockReturnValue({
      eachRepository: {
        iterator: async function* iterator() {
          yield {
            octokit: { auth: async () => ({ token: 't' }) },
            repository: { default_branch: 'main', name: 'repo', owner: { login: 'org' } },
          };
        },
      },
    });
    const results = await inspectRepositories(
      {
        appId: 'id',
        createApp,
        privateKey: 'key',
        readConfigFile: async () => ({ contents: '{}', path: 'spirit.config.json', ref: REF }),
      },
      ({ repository: { name } }) => name,
    );

    expect(createApp).toHaveBeenCalledWith('id', 'key');
    expect(results).toEqual(['repo']);
  });

  it('should work without a logger', async () => {
    await expect(
      inspectRepositories({ listRepositories: repositories(repository({ archived: true })) }, jest.fn()),
    ).resolves.toEqual([]);
  });
});
