import { DEFAULT_ASSETS_GIT_TEMPLATES, DEFAULT_TOKENS_GIT_TEMPLATES } from '../defaults';
import { assertSafeGitBranch, resolveGitTemplates } from '../templates';

const context = { brand: 'Spirit', out: 'src', owner: 'alma-oss', repo: 'repo', slug: 'spirit' };

describe('default git templates', () => {
  it.each([
    ['assets', DEFAULT_ASSETS_GIT_TEMPLATES, 'icons', 'Chore(icons): Sync Spirit icons from Figma'],
    ['tokens', DEFAULT_TOKENS_GIT_TEMPLATES, 'tokens', 'chore(tokens): sync Spirit tokens from Figma'],
  ])('should resolve the %s defaults', (_name, defaults, scope, title) => {
    const resolved = resolveGitTemplates({}, {}, context, defaults);

    expect(resolved.title).toBe(title);
    expect(resolved.commitMessage).toBe(`chore(${scope}): sync Spirit ${scope} from Figma`);
    expect(assertSafeGitBranch(resolved.branch)).toBe(`chore/figma-${scope}-sync-spirit`);
  });
});
