import { parseComponentMetadata, pickString } from '../componentMetadata';

describe('parseComponentMetadata', () => {
  it('should return the Storybook link of any component', () => {
    expect(parseComponentMetadata({ component: 'Tabs', storybookUrl: 'https://example.com/storybook' })).toEqual({
      storybookUrl: 'https://example.com/storybook',
    });
  });

  it('should keep the Storybook link of a registered component with broken controls', () => {
    expect(
      parseComponentMetadata({
        component: 'Button',
        controls: [{ name: 'color' }],
        storybookUrl: 'https://example.com/storybook',
      }),
    ).toEqual({ storybookUrl: 'https://example.com/storybook' });
  });

  it('should return an empty object for a component without links', () => {
    expect(parseComponentMetadata({ component: 'Tabs' })).toEqual({});
  });

  it('should return null for a malformed link or a missing component name', () => {
    expect(parseComponentMetadata({ component: 'Tabs', storybookUrl: 42 })).toBeNull();
    expect(parseComponentMetadata({ storybookUrl: 'https://example.com' })).toBeNull();
    expect(parseComponentMetadata(null)).toBeNull();
  });
});

describe('pickString', () => {
  it('should return the key with its value when the value is a string', () => {
    expect(pickString({ storybookUrl: 'https://example.com' }, 'storybookUrl')).toEqual({
      storybookUrl: 'https://example.com',
    });
  });

  it('should return an empty object when the value is missing or not a string', () => {
    expect(pickString({}, 'storybookUrl')).toEqual({});
    expect(pickString({ storybookUrl: 42 }, 'storybookUrl')).toEqual({});
  });
});
