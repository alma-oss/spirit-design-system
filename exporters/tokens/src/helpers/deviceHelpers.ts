/**
 * Generates a device-specific token value by appending the device name to the token value.
 *
 * @param {string} tokenValue - The base token value.
 * @param {string} device - The device name to append.
 * @returns {string} - The lowercase device-specific token value.
 */
export const getDeviceTokenValue = (tokenValue: string, device: string): string =>
  `${tokenValue}-${device}`.toLowerCase();
