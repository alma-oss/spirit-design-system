import { formatGitHubActionsOutput } from '../output';

describe('formatGitHubActionsOutput', () => {
  it('should write a matrix and a flag for each section', () => {
    expect(formatGitHubActionsOutput({ assets: [{ repo: 'a' }], tokens: [] })).toBe(
      'assets-matrix<<ASSETS_MATRIX\n{"include":[{"repo":"a"}]}\nASSETS_MATRIX\nhas-assets=true\n' +
        'tokens-matrix<<TOKENS_MATRIX\n{"include":[]}\nTOKENS_MATRIX\nhas-tokens=false\n',
    );
  });
});
