import {
  generateTsBarrelFile,
  generateTsRootThemesFileContent,
  generateTsRootThemesFileImports,
  generateTsThemesRootFile,
  jsImportStatement,
} from '../ts';

const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];

describe('ts format', () => {
  describe('generateTsBarrelFile', () => {
    it.each([
      [[{ fileName: 'borders' }], "export * from './borders';\n"],
      [[{ fileName: 'other' }, { fileName: 'borders' }], "export * from './borders';\nexport * from './other';\n"],
      [[{ fileName: 'borders.ts' }], "export * from './borders';\n"],
    ])('should generate the barrel file of %j', (files, expected) => {
      expect(generateTsBarrelFile(files)).toBe(expected);
    });
  });

  describe('generateTsThemesRootFile', () => {
    it('should generate themes root file content', () => {
      expect(generateTsThemesRootFile(themes)).toBe(`import * as themeLight from './theme-light';
import * as themeLightInverted from './theme-light-inverted';\n
// The first theme is the default theme, as the left column in the Figma table.
export const themes = {
  themeLight: {
    tokens: themeLight,
  },
  themeLightInverted: {
    tokens: themeLightInverted,
  },
};
`);
    });
  });

  describe('generateTsRootThemesFileContent', () => {
    it('should generate root themes file content', () => {
      expect(generateTsRootThemesFileContent(themes)).toBe(
        'themeLight: {\ntokens: themeLight,\n},\nthemeLightInverted: {\ntokens: themeLightInverted,\n},',
      );
    });
  });

  describe('generateTsRootThemesFileImports', () => {
    it('should generate root themes file imports', () => {
      expect(generateTsRootThemesFileImports(themes)).toBe(
        "import * as themeLight from './theme-light';\nimport * as themeLightInverted from './theme-light-inverted';",
      );
    });
  });

  describe('jsImportStatement', () => {
    it('should generate js import statement', () => {
      expect(jsImportStatement('theme-light')).toBe("import * as themeLight from './theme-light';");
    });
  });
});
