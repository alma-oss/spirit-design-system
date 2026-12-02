import fs from 'fs';
import path from 'path';
import {
  generateScssBarrelFile,
  generateScssRootThemesFileContent,
  generateScssRootThemesFileImports,
  generateScssThemesRootFile,
  scssImportStatement,
} from '../scss';

const mockedRootThemeFile = fs.readFileSync(
  path.join(__dirname, '../../generators/__fixtures__/mockedRootThemeFile.scss'),
  'utf-8',
);
const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];

describe('scss format', () => {
  describe('generateScssBarrelFile', () => {
    it.each([
      [[{ fileName: 'borders' }], "@forward 'borders';\n"],
      [[{ fileName: 'other' }, { fileName: 'borders' }], "@forward 'borders';\n@forward 'other';\n"],
      [[{ fileName: '_borders.scss' }], "@forward 'borders';\n"],
    ])('should generate the barrel file of %j', (files, expected) => {
      expect(generateScssBarrelFile(files)).toBe(expected);
    });
  });

  describe('generateScssThemesRootFile', () => {
    it('should generate themes root file content', () => {
      expect(generateScssThemesRootFile(themes)).toBe(mockedRootThemeFile);
    });
  });

  describe('generateScssRootThemesFileContent', () => {
    it('should generate root themes file content', () => {
      expect(generateScssRootThemesFileContent(themes)).toBe(
        'theme-light: (\n' +
          'variables: meta.module-variables(theme-light),\n' +
          'mixins: meta.module-mixins(theme-light),\n),\n' +
          'theme-light-inverted: (\n' +
          'variables: meta.module-variables(theme-light-inverted),\n' +
          'mixins: meta.module-mixins(theme-light-inverted),\n' +
          '),',
      );
    });
  });

  describe('generateScssRootThemesFileImports', () => {
    it('should generate root themes file imports', () => {
      expect(generateScssRootThemesFileImports(themes)).toBe(
        "@use 'themes/theme-light';\n@use 'themes/theme-light-inverted';",
      );
    });
  });

  describe('scssImportStatement', () => {
    it('should generate scss import statement', () => {
      expect(scssImportStatement('theme-light')).toBe("@use 'themes/theme-light';");
    });
  });
});
