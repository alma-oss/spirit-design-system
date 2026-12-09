import { parseComponentMetadata, pickString } from '../componentMetadata';

describe('parseComponentMetadata', () => {
  it('should return the links and hidden tabs of any component', () => {
    expect(
      parseComponentMetadata({
        component: 'Tabs',
        storybookUrl: 'https://example.com/storybook',
        figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
        hiddenTabs: ['web-preview'],
      }),
    ).toEqual({
      storybookUrl: 'https://example.com/storybook',
      figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
      hiddenTabs: ['web-preview'],
    });
  });

  it('should keep the metadata of a registered component with broken controls', () => {
    expect(
      parseComponentMetadata({
        component: 'Button',
        controls: [{ name: 'color' }],
        figmaUrl: 'https://example.com/figma',
        hiddenTabs: ['web-preview'],
      }),
    ).toEqual({ figmaUrl: 'https://example.com/figma', hiddenTabs: ['web-preview'] });
  });

  it('should return an empty object for a component without links', () => {
    expect(parseComponentMetadata({ component: 'Tabs' })).toEqual({});
  });

  it('should return null for a malformed link, malformed hidden tabs, or a missing component name', () => {
    expect(parseComponentMetadata({ component: 'Tabs', figmaUrl: 42 })).toBeNull();
    expect(parseComponentMetadata({ component: 'Tabs', hiddenTabs: 'web-preview' })).toBeNull();
    expect(parseComponentMetadata({ figmaUrl: 'https://example.com' })).toBeNull();
    expect(parseComponentMetadata(null)).toBeNull();
  });
});

describe('pickString', () => {
  it('should return the key with its value when the value is a string', () => {
    expect(pickString({ figmaUrl: 'https://example.com' }, 'figmaUrl')).toEqual({ figmaUrl: 'https://example.com' });
  });

  it('should return an empty object when the value is missing or not a string', () => {
    expect(pickString({}, 'figmaUrl')).toEqual({});
    expect(pickString({ figmaUrl: 42 }, 'figmaUrl')).toEqual({});
  });
});
