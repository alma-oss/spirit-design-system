import { parsePlaygroundFile } from '../playgroundConfig';

describe('parsePlaygroundFile', () => {
  it('should parse a link-only file for a component that is not registered', () => {
    expect(
      parsePlaygroundFile({
        component: 'Tabs',
        figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
        hiddenTabs: ['web-preview'],
      }),
    ).toEqual({
      figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
      hiddenTabs: ['web-preview'],
      playground: null,
    });
  });

  it('should return a playground only for a registered component', () => {
    const file = parsePlaygroundFile({ component: 'Button', controls: [], figmaUrl: 'https://example.com/figma' });

    expect(file?.playground).toEqual({ component: 'Button', controls: [] });
    expect(file?.figmaUrl).toBe('https://example.com/figma');
  });

  it('should reject a registered component with a broken control', () => {
    expect(parsePlaygroundFile({ component: 'Button', controls: [{ name: 'color' }] })).toBeNull();
  });

  it('should reject a file with a malformed link or without a component name', () => {
    expect(parsePlaygroundFile({ component: 'Tabs', figmaUrl: 42 })).toBeNull();
    expect(parsePlaygroundFile({ figmaUrl: 'https://example.com' })).toBeNull();
    expect(parsePlaygroundFile(null)).toBeNull();
  });
});
