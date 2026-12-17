import { parseTypeLinks, renderTypeLink } from '../typeLinks';

const entry = `
- types: [SizeDictionaryType, SizeExtendedDictionaryType]
  text: Size dictionary
  label: dictionary-size
  url: https://example.com/size
`;

describe('parseTypeLinks', () => {
  it('should map every listed type name to its link', () => {
    const links = parseTypeLinks(entry);

    expect(links.get('SizeDictionaryType')).toEqual({
      text: 'Size dictionary',
      label: 'dictionary-size',
      url: 'https://example.com/size',
    });
    expect(links.get('SizeExtendedDictionaryType')).toBe(links.get('SizeDictionaryType'));
  });

  it('should return no links for an empty file', () => {
    expect(parseTypeLinks('').size).toBe(0);
  });

  it('should fail when the file is not a list', () => {
    expect(() => parseTypeLinks('a: b')).toThrow('expected a list of links');
  });

  it.each([
    ['types', '- text: A\n  label: a\n  url: https://x\n'],
    ['text', '- types: [A]\n  label: a\n  url: https://x\n'],
    ['label', '- types: [A]\n  text: A\n  url: https://x\n'],
    ['url', '- types: [A]\n  text: A\n  label: a\n'],
  ])('should fail when an entry has no %s', (_field, yamlText) => {
    expect(() => parseTypeLinks(yamlText)).toThrow('entry 1: needs "types"');
  });

  it('should fail when a type is listed twice', () => {
    expect(() => parseTypeLinks(`${entry}${entry}`)).toThrow('the type "SizeDictionaryType" is listed more than once');
  });
});

describe('renderTypeLink', () => {
  it('should write the link in the reference style', () => {
    expect(renderTypeLink({ text: 'Size', label: 'size', url: 'https://x' })).toBe('[Size][size]');
  });
});
