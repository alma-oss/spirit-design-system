import { resolveFormat, formats, isFormat } from '../index';

describe('formats', () => {
  describe('resolveFormat', () => {
    it.each(Object.keys(formats))('should resolve the %s format', (name) => {
      expect(resolveFormat(name)).toBe(formats[name as keyof typeof formats]);
    });

    it.each(['css', 'json', '', 'toString', '__proto__'])('should throw for the unknown format "%s"', (name) => {
      expect(() => resolveFormat(name)).toThrow(`Unknown output format "${name}", expected one of: scss, ts.`);
    });
  });

  describe('isFormat', () => {
    it.each([
      ['scss', true],
      ['ts', true],
      ['js', false],
      ['constructor', false],
    ])('should return for "%s" %s', (name, expected) => {
      expect(isFormat(name)).toBe(expected);
    });
  });
});
