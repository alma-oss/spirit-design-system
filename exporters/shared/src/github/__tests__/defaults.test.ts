import { DEFAULT_ASSETS_GIT_TEMPLATES, DEFAULT_TOKENS_GIT_TEMPLATES } from '../defaults';
import { assertSafeGitBranch, resolveGitTemplates } from '../templates';

const context = { brand: 'Spirit', out: 'src', owner: 'alma-oss', repo: 'repo', slug: 'spirit' };

describe('default git templates', () => {
  it.each([
    [
      'assets',
      DEFAULT_ASSETS_GIT_TEMPLATES,
      'chore(icons): sync Spirit icons from Figma',
      'Chore(icons): Sync Spirit icons from Figma',
      'chore/figma-icons-sync-spirit',
    ],
    [
      'tokens',
      DEFAULT_TOKENS_GIT_TEMPLATES,
      'chore(design-tokens): sync Spirit tokens from Figma',
      'chore(design-tokens): sync Spirit tokens from Figma',
      'chore/figma-tokens-sync-spirit',
    ],
  ])('should resolve the %s defaults', (_name, defaults, commitMessage, title, branch) => {
    const resolved = resolveGitTemplates({}, {}, context, defaults);

    expect(resolved.title).toBe(title);
    expect(resolved.commitMessage).toBe(commitMessage);
    expect(assertSafeGitBranch(resolved.branch)).toBe(branch);
  });
});
