import { getDeviceTokenValue } from '../deviceHelpers';

describe('deviceHelper', () => {
  describe('getDeviceTokenValue', () => {
    it.each([
      ['value', 'device', 'value-device'],
      ['value', 'Device-Name', 'value-device-name'],
    ])('should return the lowercase token value of %s and the device %s as %s', (value, device, expected) => {
      expect(getDeviceTokenValue(value, device)).toBe(expected);
    });
  });
});
