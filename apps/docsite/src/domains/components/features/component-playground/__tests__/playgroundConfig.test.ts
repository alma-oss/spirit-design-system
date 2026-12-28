import { parsePlaygroundConfig } from '../playgroundConfig';

describe('parsePlaygroundConfig', () => {
  it('should return the playground of a registered component', () => {
    expect(
      parsePlaygroundConfig({
        component: 'Button',
        controls: [],
      }),
    ).toEqual({ component: 'Button', controls: [] });
  });

  it('should return null for a component that is not registered', () => {
    expect(parsePlaygroundConfig({ component: 'Tabs', controls: [] })).toBeNull();
  });

  it('should return null for a registered component without controls', () => {
    expect(parsePlaygroundConfig({ component: 'Button' })).toBeNull();
  });

  it('should return null for a registered component with a broken control', () => {
    expect(parsePlaygroundConfig({ component: 'Button', controls: [{ name: 'color' }] })).toBeNull();
  });

  it('should return null for a missing component name or non-object value', () => {
    expect(parsePlaygroundConfig({ controls: [] })).toBeNull();
    expect(parsePlaygroundConfig(null)).toBeNull();
  });
});
