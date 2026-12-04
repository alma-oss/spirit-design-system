import { buildPullRequestBody } from '../body';

describe('buildPullRequestBody', () => {
  it('should list the changed files and the publish notes', () => {
    const body = buildPullRequestBody(
      'Spirit',
      [
        { file: 'tokens/a.scss', type: 'updated' },
        { file: 'tokens/b.scss', type: 'deleted' },
      ],
      'Notes',
    );

    expect(body).toContain('- 2 token files changed');
    expect(body).toContain('- `tokens/a.scss` (updated)\n- `tokens/b.scss` (deleted)');
    expect(body).toContain('## Figma Publish Notes\n\nNotes\n');
    expect(body).toContain('managed by the Figma tokens sync workflow');
  });

  it('should leave out empty sections', () => {
    const body = buildPullRequestBody('Spirit', [{ file: 'tokens/a.scss', type: 'added' }], '');

    expect(body).toContain('- 1 token file changed');
    expect(body).not.toContain('Figma Publish Notes');
    expect(buildPullRequestBody('Spirit', [], '')).not.toContain('Changed Token Files');
  });
});
