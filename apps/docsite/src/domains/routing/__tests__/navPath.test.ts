import { containsPath, isOpenBranch } from '../navPath';

const visualAssets = { href: '/design/visual-assets', children: [{ href: '/design/icons' }] };
const globalTokens = {
  href: '/design/global-tokens',
  children: [{ href: '/design/global-tokens/radius', children: [{ href: '/design/global-tokens/radius/usage' }] }],
};

describe('containsPath', () => {
  it('should find the path on the node itself and on any level under it', () => {
    expect(containsPath(globalTokens, '/design/global-tokens')).toBe(true);
    expect(containsPath(globalTokens, '/design/global-tokens/radius')).toBe(true);
    expect(containsPath(globalTokens, '/design/global-tokens/radius/usage')).toBe(true);
  });

  it('should not match a path that only shares the URL prefix', () => {
    expect(containsPath(globalTokens, '/design/global-tokens/typography')).toBe(false);
  });
});

describe('isOpenBranch', () => {
  it('should open the group that holds the current page, even when their URLs differ', () => {
    expect(isOpenBranch(visualAssets, '/design/icons', true)).toBe(true);
  });

  it('should keep a group closed when the current page is placed elsewhere in the navigation', () => {
    expect(isOpenBranch(globalTokens, '/design/global-tokens/typography', true)).toBe(false);
  });

  it('should open a group by the URL prefix when the current page is not in the navigation', () => {
    expect(isOpenBranch(globalTokens, '/design/global-tokens/typography', false)).toBe(true);
    expect(isOpenBranch(visualAssets, '/design/global-tokens/typography', false)).toBe(false);
  });
});
