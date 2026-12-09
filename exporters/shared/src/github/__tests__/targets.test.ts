import type { RepositoryInspection } from '../discover';
import { assertTargetLimit, resolveDiscoverTargets } from '../targets';

const defaults = {
  branch: 'chore/sync-{slug}',
  commitMessage: 'chore: sync {brand}',
  pullRequestTitle: 'Sync {brand}',
};

const createInspection = (log: (message: string) => void = jest.fn(), redact = false): RepositoryInspection => ({
  config: {},
  configFile: { path: 'spirit.config.json', ref: 'a'.repeat(40) },
  label: 'org/repo',
  log,
  redact,
  repository: { archived: false, defaultBranch: 'main', disabled: false, name: 'repo', owner: 'org', token: 't' },
});

describe('resolveDiscoverTargets', () => {
  it('should resolve a matrix entry for each target', () => {
    expect(
      resolveDiscoverTargets(
        createInspection(),
        {},
        [{ fileKey: 'figma-file', brand: 'Spirit', out: 'a/b' }],
        defaults,
      ),
    ).toEqual([
      {
        base: 'main',
        branch: 'chore/sync-repo-a-b',
        brand: 'Spirit',
        commitMessage: 'chore: sync Spirit',
        configFile: 'spirit.config.json',
        fileKey: 'figma-file',
        out: 'a/b',
        owner: 'org',
        ref: 'a'.repeat(40),
        repo: 'repo',
        slug: 'repo-a-b',
        title: 'Sync Spirit',
      },
    ]);
  });

  it('should skip the repository for an invalid template', () => {
    const log = jest.fn();

    expect(
      resolveDiscoverTargets(createInspection(log), {}, [{ brand: 'B', out: 'o', branch: '../x' }], defaults),
    ).toEqual([]);
    expect(log).toHaveBeenCalledWith(expect.stringContaining('Skipping org/repo: Resolved git branch'));
  });

  it('should redact the reason for an invalid template', () => {
    const log = jest.fn();

    resolveDiscoverTargets(createInspection(log, true), {}, [{ brand: 'B', out: 'o', branch: '../x' }], defaults);

    expect(log).toHaveBeenCalledWith('Skipping org/repo: invalid Git template configuration.');
  });

  it('should skip the repository when branches collide', () => {
    const log = jest.fn();
    const targets = [
      { brand: 'A', out: 'a', branch: 'chore/same' },
      { brand: 'B', out: 'b', branch: 'chore/same' },
    ];

    expect(resolveDiscoverTargets(createInspection(log), {}, targets, defaults)).toEqual([]);
    expect(log).toHaveBeenCalledWith('Skipping org/repo: resolved git branches are not unique.');
  });

  it('should skip the repository when output directories overlap', () => {
    const log = jest.fn();
    const targets = [
      { brand: 'A', out: 'tokens', branch: 'chore/a' },
      { brand: 'B', out: 'tokens/nested', branch: 'chore/b' },
    ];

    expect(resolveDiscoverTargets(createInspection(log), {}, targets, defaults)).toEqual([]);
    expect(log).toHaveBeenCalledWith('Skipping org/repo: resolved output directories overlap.');
  });
});

describe('assertTargetLimit', () => {
  it('should allow up to the limit and reject more', () => {
    expect(() => assertTargetLimit('token', new Array(128))).not.toThrow();
    expect(() => assertTargetLimit('token', new Array(129))).toThrow(
      'Discovered 129 token sync targets, exceeding the limit of 128 per run.',
    );
  });
});
