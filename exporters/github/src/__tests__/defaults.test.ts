import { DEFAULT_ASSETS_GIT_TEMPLATES, DEFAULT_TOKENS_GIT_TEMPLATES } from '../defaults';
import { assertSafeGitBranch, resolveGitTemplates } from '../templates';

const context = { brand: 'Spirit', out: 'src', owner: 'alma-oss', repo: 'repo', slug: 'spirit' };

describe('default git templates', () => {
  it.each([
    ['assets', DEFAULT_ASSETS_GIT_TEMPLATES, 'icons'],
    ['tokens', DEFAULT_TOKENS_GIT_TEMPLATES, 'tokens'],
  ])('should resolve the %s defaults to a lowercase conventional title', (_name, defaults, scope) => {
    const resolved = resolveGitTemplates({}, {}, context, defaults);

    expect(resolved.title).toBe(`chore(${scope}): sync Spirit ${scope} from Figma`);
    expect(resolved.commitMessage).toBe(resolved.title);
    expect(assertSafeGitBranch(resolved.branch)).toBe(`chore/figma-${scope}-sync-spirit`);
  });
});
