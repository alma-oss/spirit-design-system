import {
  formatTypographyStyle,
  jsKeyValueTemplate,
  jsObjectTemplate,
  scssKeyValueTemplate,
  scssObjectTemplate,
} from '../typographyFormatter';

describe('typographyFormatter', () => {
  describe('object templates', () => {
    it('should render a JS object', () => {
      expect(jsObjectTemplate(['a: 1', 'b: 2'])).toBe('{\na: 1,\nb: 2,\n}');
    });

    it('should render an SCSS map', () => {
      expect(scssObjectTemplate(['a: 1', 'b: 2'])).toBe('(\na: 1,\nb: 2,\n)');
    });
  });

  describe('key-value templates', () => {
    it.each([
      ['fontFamily', 'monospace', 'fontFamily: "monospace"'],
      ['fontFamily', 'Inter sans', 'fontFamily: "Inter sans"'],
      ['fontFamily', "'Inter', sans-serif", 'fontFamily: "\'Inter\', sans-serif"'],
      ['fontFamily', "'Neue Kabel', 'Arial'", "fontFamily: \"'Neue Kabel', 'Arial'\""],
      ['fontStyle', "'italic'", "fontStyle: 'italic'"],
      ['fontWeight', 600, 'fontWeight: 600'],
      ['lineHeight', '1.4286', 'lineHeight: 1.4286'],
      ['fontFamily', '"Inter"', 'fontFamily: "Inter"'],
      ['letterSpacing', '-0.5', 'letterSpacing: -0.5'],
    ])('should format JS %s', (key, value, expected) => {
      expect(jsKeyValueTemplate(key, value)).toBe(expected);
    });

    it.each([
      ['fontFamily', "'Inter', sans-serif", 'font-family: "\'Inter\', sans-serif"'],
      ['fontWeight', 600, 'font-weight: 600'],
      ['fontStyle', "'italic'", 'font-style: italic'],
    ])('should format SCSS %s', (key, value, expected) => {
      expect(scssKeyValueTemplate(key, value)).toBe(expected);
    });
  });

  describe('formatTypographyStyle', () => {
    const style = { fontFamily: "'Inter', sans-serif", fontSize: "'1rem'", fontStyle: "'normal'", fontWeight: 400 };

    it('should render an SCSS map', () => {
      expect(formatTypographyStyle(style, false)).toBe(
        '(\nfont-family: "\'Inter\', sans-serif",\nfont-size: 1rem,\nfont-style: normal,\nfont-weight: 400,\n)',
      );
    });

    it('should render a JS object', () => {
      expect(formatTypographyStyle({ ...style, lineHeight: '1.5' }, true)).toBe(
        "{\nfontFamily: \"'Inter', sans-serif\",\nfontSize: '1rem',\nfontStyle: 'normal',\nfontWeight: 400,\nlineHeight: 1.5,\n}",
      );
    });
  });
});
