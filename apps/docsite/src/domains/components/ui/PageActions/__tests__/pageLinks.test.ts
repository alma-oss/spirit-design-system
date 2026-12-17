import { FIGMA_URL, GITHUB_URL, STORYBOOK_URL } from '@local/config/externalLinks';
import { componentGithubUrl, getComponentPageLinks } from '../pageLinks';

const REACT_BUTTON_URL =
  'https://github.com/alma-oss/spirit-design-system/tree/main/packages/web-react/src/components/Button';
const WEB_OFFCANVAS_URL =
  'https://github.com/alma-oss/spirit-design-system/tree/main/packages/web/src/scss/components/Offcanvas';

describe('getComponentPageLinks', () => {
  it('should use the playground urls and the component folder on GitHub', () => {
    expect(
      getComponentPageLinks('button', {
        storybookUrl: 'https://example.com/storybook',
        figmaUrl: 'https://example.com/figma',
      }),
    ).toEqual([
      { label: 'Open in Storybook', href: 'https://example.com/storybook' },
      { label: 'Open on GitHub', href: REACT_BUTTON_URL },
      { label: 'Open in Figma', href: 'https://example.com/figma' },
    ]);
  });

  it('should use the per-component Figma page for a component that has no playground', () => {
    expect(
      getComponentPageLinks('tabs', { figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2' }),
    ).toContainEqual({
      label: 'Open in Figma',
      href: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
    });
  });

  it('should fall back to the listing urls', () => {
    expect(getComponentPageLinks('button')).toEqual([
      { label: 'Open in Storybook', href: STORYBOOK_URL },
      { label: 'Open on GitHub', href: REACT_BUTTON_URL },
      { label: 'Open in Figma', href: FIGMA_URL },
    ]);
  });

  it('should link the web package folder for a web-only component', () => {
    expect(getComponentPageLinks('offcanvas', { webOnly: true })).toContainEqual({
      label: 'Open on GitHub',
      href: WEB_OFFCANVAS_URL,
    });
  });
});

describe('componentGithubUrl', () => {
  it('should link the React component folder by default', () => {
    expect(componentGithubUrl('button')).toBe(REACT_BUTTON_URL);
  });

  it('should link the web package folder when the component is web-only', () => {
    expect(componentGithubUrl('offcanvas', { webOnly: true })).toBe(WEB_OFFCANVAS_URL);
  });

  it('should link the repository when the slug is not a valid component slug', () => {
    expect(componentGithubUrl('../button')).toBe(GITHUB_URL);
  });
});
