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

describe('format syntax', () => {
  describe.each([
    [
      'scss',
      'font-size',
      'font-size',
      '$font-size',
      '$font-size',
      'mobile',
      '$gap: 4px !default;',
      '$gap: var(--gap);',
    ],
    [
      'ts',
      'font-size',
      'fontSize',
      'fontSize',
      'font-size',
      'mobile',
      "export const gap = '4px';",
      "export const gap = 'var(--gap)';",
    ],
  ] as const)('%s', (name, input, outputName, variableName, rootKey, deviceName, declaration, referenceDeclaration) => {
    const format = formats[name];

    it('should name things in the casing of the format', () => {
      expect(format.outputName(input)).toBe(outputName);
      expect(format.variableName(input)).toBe(variableName);
      expect(format.rootKey(input)).toBe(rootKey);
      expect(format.deviceName('Mobile')).toBe(deviceName);
    });

    it('should declare variables', () => {
      expect(format.declaration('gap', '4px')).toBe(declaration);
      expect(format.referenceDeclaration('gap', 'var(--gap)')).toBe(referenceDeclaration);
    });
  });

  it.each([
    ['scss', '-colors'],
    ['ts', 'Colors'],
  ] as const)('should suffix the color groups of %s with "%s"', (name, suffix) => {
    expect(formats[name].colorGroupSuffix).toBe(suffix);
  });

  it('should declare a number of TypeScript without quotes', () => {
    expect(formats.ts.declaration('gap', 4)).toBe('export const gap = 4;');
  });

  it('should generate a mixin in SCSS only', () => {
    expect(formats.ts.generateMixin([], 'p-', true, false, 'mixin', '')).toBe('');
    expect(formats.scss.generateMixin([], 'p-', true, false, 'mixin', '')).toContain('@mixin mixin');
  });
});
