import { parsePlaygroundConfig } from '../playgroundConfig';

describe('parsePlaygroundConfig', () => {
  it('should return the playground of a registered component', () => {
    expect(
      parsePlaygroundConfig({
        component: 'Button',
        controls: [],
        storybookUrl: 'https://example.com/storybook',
        figmaUrl: 'https://example.com/figma',
      }),
    ).toEqual({ component: 'Button', controls: [], storybookUrl: 'https://example.com/storybook' });
  });

  it('should return null for a component that is not registered', () => {
    expect(parsePlaygroundConfig({ component: 'Tabs', controls: [] })).toBeNull();
  });

  it('should return null for a registered component without controls', () => {
    expect(parsePlaygroundConfig({ component: 'Button', figmaUrl: 'https://example.com/figma' })).toBeNull();
  });

  it('should return null for a registered component with a broken control', () => {
    expect(parsePlaygroundConfig({ component: 'Button', controls: [{ name: 'color' }] })).toBeNull();
  });

  it('should return null for a malformed Storybook link or a missing component name', () => {
    expect(parsePlaygroundConfig({ component: 'Button', controls: [], storybookUrl: 42 })).toBeNull();
    expect(parsePlaygroundConfig({ controls: [] })).toBeNull();
    expect(parsePlaygroundConfig(null)).toBeNull();
  });
});
