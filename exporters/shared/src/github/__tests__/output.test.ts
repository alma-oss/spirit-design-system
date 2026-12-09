import {
  appendGitHubStepSummary,
  formatDeliveryStepSummary,
  formatDiscoverStepSummary,
  formatGitHubActionsOutput,
  formatSyncStepSummary,
} from '../output';

describe('formatGitHubActionsOutput', () => {
  it('should write a matrix and a flag for each section', () => {
    expect(formatGitHubActionsOutput({ assets: [{ repo: 'a' }], tokens: [] })).toBe(
      'assets-matrix<<ASSETS_MATRIX\n{"include":[{"repo":"a"}]}\nASSETS_MATRIX\nhas-assets=true\n' +
        'tokens-matrix<<TOKENS_MATRIX\n{"include":[]}\nTOKENS_MATRIX\nhas-tokens=false\n',
    );
  });
});

describe('formatDiscoverStepSummary', () => {
  it('should report counts and that both syncs will run', () => {
    expect(
      formatDiscoverStepSummary({
        assetCount: 2,
        eventName: 'repository_dispatch',
        hasFileKeyFilter: true,
        tokenCount: 1,
      }),
    ).toBe(
      [
        '### Figma library publish — discovery',
        '',
        '| | |',
        '| --- | --- |',
        '| Trigger | `repository_dispatch` |',
        '| File key filter | set |',
        '| Asset targets | 2 |',
        '| Token targets | 1 |',
        '',
        '',
      ].join('\n'),
    );
  });

  it('should explain when no targets match', () => {
    expect(
      formatDiscoverStepSummary({
        assetCount: 0,
        eventName: 'workflow_dispatch',
        hasFileKeyFilter: false,
        tokenCount: 0,
      }),
    ).toContain('No sync targets matched this publish.');
  });

  it('should explain a tokens-only or assets-only run', () => {
    expect(
      formatDiscoverStepSummary({
        assetCount: 0,
        hasFileKeyFilter: true,
        tokenCount: 3,
      }),
    ).toContain('Assets sync skipped; tokens sync will run.');
    expect(
      formatDiscoverStepSummary({
        assetCount: 1,
        hasFileKeyFilter: true,
        tokenCount: 0,
      }),
    ).toContain('Tokens sync skipped; assets sync will run.');
  });
});

describe('formatSyncStepSummary', () => {
  it('should render privacy-safe sync lines', () => {
    expect(formatSyncStepSummary({ kind: 'tokens', lines: ['Generated 41 token files (18 changed)'] })).toBe(
      ['### Tokens sync', '', '- Generated 41 token files (18 changed)', '', ''].join('\n'),
    );
  });

  it('should fall back when there are no lines', () => {
    expect(formatSyncStepSummary({ kind: 'assets', lines: [] })).toContain('No targets synchronized');
  });
});

describe('formatDeliveryStepSummary', () => {
  it('should include the pull request number when present', () => {
    expect(formatDeliveryStepSummary({ changed: true, label: 'Token', pullRequestNumber: 17 })).toContain('#17');
    expect(formatDeliveryStepSummary({ changed: false, label: 'Token', pullRequestNumber: 17 })).toContain(
      '#17 (refreshed)',
    );
    expect(formatDeliveryStepSummary({ changed: false, label: 'Asset' })).toContain('| Pull request | none |');
  });
});

describe('appendGitHubStepSummary', () => {
  const original = process.env.GITHUB_STEP_SUMMARY;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.GITHUB_STEP_SUMMARY;
    } else {
      process.env.GITHUB_STEP_SUMMARY = original;
    }
  });

  it('should skip writing when the summary path is unset', async () => {
    const write = jest.fn();

    delete process.env.GITHUB_STEP_SUMMARY;
    await appendGitHubStepSummary('ignored', write);

    expect(write).not.toHaveBeenCalled();
  });

  it('should append markdown to the summary path', async () => {
    const write = jest.fn();

    process.env.GITHUB_STEP_SUMMARY = '/tmp/summary.md';
    await appendGitHubStepSummary('hello', write);

    expect(write).toHaveBeenCalledWith('/tmp/summary.md', 'hello');
  });
});
