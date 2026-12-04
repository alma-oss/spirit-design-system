import { createGitHubApp, listAppRepositories, type GitHubAppLike } from '../app';

describe('listAppRepositories', () => {
  it('should list installation repositories with their tokens', async () => {
    const app: GitHubAppLike = {
      eachRepository: {
        iterator: async function* iterator() {
          yield {
            octokit: { auth: async () => ({ token: 'installation-token' }) },
            repository: { default_branch: 'main', name: 'a', owner: { login: 'org' } },
          };
          yield {
            octokit: { auth: async () => ({}) },
            repository: { archived: true, default_branch: 'dev', disabled: true, name: 'b', owner: { login: 'org' } },
          };
          yield {
            octokit: { auth: async () => 'token' },
            repository: { default_branch: 'main', name: 'c', owner: { login: 'org' } },
          };
        },
      },
    };
    const repositories = [];

    for await (const repository of listAppRepositories(app)) {
      repositories.push(repository);
    }

    expect(repositories).toEqual([
      { archived: false, defaultBranch: 'main', disabled: false, name: 'a', owner: 'org', token: 'installation-token' },
      { archived: true, defaultBranch: 'dev', disabled: true, name: 'b', owner: 'org', token: '' },
      { archived: false, defaultBranch: 'main', disabled: false, name: 'c', owner: 'org', token: '' },
    ]);
  });
});

describe('createGitHubApp', () => {
  it('should create a GitHub App with the provided constructor', () => {
    const AppMock = jest.fn();

    createGitHubApp('id', 'key', AppMock as never);

    expect(AppMock).toHaveBeenCalledWith({ appId: 'id', privateKey: 'key' });
  });

  it('should use the default App constructor', () => {
    expect(createGitHubApp('id', 'key')).toBeDefined();
  });
});
