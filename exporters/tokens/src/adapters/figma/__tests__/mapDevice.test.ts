import { CollectionKind, type Theme } from '../../../core/types';
import { mapDevice } from '../mapDevice';

const theme = (overrides: Partial<Theme>): Theme => ({
  id: 't1',
  name: 'Light',
  codeName: 'light',
  collection: CollectionKind.Color,
  isDefault: true,
  ...overrides,
});

describe('mapDevice', () => {
  it('should map a device theme to a device entry', () => {
    expect(
      mapDevice(
        theme({
          id: 'd1',
          name: 'Mobile',
          codeName: 'mobile',
          collection: CollectionKind.Devices,
          device: 'mobile',
        }),
      ),
    ).toEqual({ name: 'mobile', themeId: 'd1' });
  });

  it('should return null for non-device themes', () => {
    expect(mapDevice(theme({}))).toBeNull();
    expect(mapDevice(theme({ collection: CollectionKind.Devices }))).toBeNull();
  });
});
