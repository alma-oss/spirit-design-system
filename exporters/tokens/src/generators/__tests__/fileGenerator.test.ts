import fs from 'fs';
import path from 'path';
import { exampleDeviceTokens } from '../../../tests/fixtures/internal-model/exampleDeviceTokens';
import { exampleDimensionAndStringTokens } from '../../../tests/fixtures/internal-model/exampleDimensionAndStringTokens';
import { createTokenIndex } from '../../core/tokenIndex';
import { CollectionKind, type DesignToken, type Theme, type TokenCollection } from '../../core/types';
import { nonThemedFilesData } from '../../config/fileConfig';
import {
  generateBarrelFile,
  generateFiles,
  generateOutputFilesByThemes,
  generateRootThemesFileContent,
  generateRootThemesFileImports,
  generateThemesRootFile,
  jsImportStatement,
  scssImportStatement,
} from '../fileGenerator';

const mockedExpectedResult = fs.readFileSync(
  path.join(__dirname, '../../../tests/fixtures/exampleFileContent.scss'),
  'utf-8',
);
const mockedExpectedDeviceResult = fs.readFileSync(
  path.join(__dirname, '../../../tests/fixtures/exampleFileDeviceContent.scss'),
  'utf-8',
);
const emptyFile = "/* This file was generated, don't change manually */\n\n";
const barrelFile = fs.readFileSync(path.join(__dirname, '../__fixtures__/barrelFileMock.scss'), 'utf-8');
const barrelThemeFile = "@forward 'colors';\n@forward 'shadows';\n";
const barrelColorTokensFile = "@forward 'color-tokens';\n@forward 'shadow-tokens';\n";
const barrelJsFile = `export * from './borders';
export * from './gradients';
export * from './other';
export * from './radii';
export * from './shadows';
export * from './spacing';
export * from './typography';
`;
const barrelJsThemeFile = "export * from './colors';\nexport * from './shadows';\n";

const mockedTsFile = `/* This file was generated, don't change manually */
export const gridSpacingDesktop = '32px';\n
export const gridColumns = '12';\n
export const grids = {
  spacing: {
    desktop: gridSpacingDesktop,
  },
  columns: gridColumns,
};\n`;

const mockedDeviceTsFile = `/* This file was generated, don't change manually */
export const gridSpacingMobile = 0;
export const gridSpacingDesktop = 0;\n
export const grids = {
  spacing: {
    mobile: gridSpacingMobile,
    desktop: gridSpacingDesktop,
  },
};\n`;

const mockedRootThemeFile = fs.readFileSync(path.join(__dirname, '../__fixtures__/mockedRootThemeFile.scss'), 'utf-8');

const mockedRootOnlyThemeJsFile = `import * as themeLight from './theme-light';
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
`;

const mockedRootThemeJsFile = `import * as themeLight from './theme-light';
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

export * from './colorTokens';
export * from './shadowTokens';
`;

const mockedColorTokensFile = `/* This file was generated, don't change manually */
@mixin color-css-variables {\n\n}\n`;

const mockedShadowTokensFile = `/* This file was generated, don't change manually */
@mixin shadow-css-variables {\n\n}\n`;

const mockedThemeRootFileContent =
  'theme-light: (\n' +
  'variables: meta.module-variables(theme-light),\n' +
  'mixins: meta.module-mixins(theme-light),\n),\n' +
  'theme-light-inverted: (\n' +
  'variables: meta.module-variables(theme-light-inverted),\n' +
  'mixins: meta.module-mixins(theme-light-inverted),\n' +
  '),';

describe('fileGenerator', () => {
  describe('generateOutputFilesByThemes', () => {
    it('should not generate the devices when there are no device tokens', () => {
      const emptyCollection: TokenCollection = {
        tokens: [],
        themedTokens: [],
        deviceTokens: [],
        groups: [],
        themes: [],
        devices: [],
        metadata: { source: 'test', fetchedAt: new Date() },
      };
      const outputFiles = generateOutputFilesByThemes(emptyCollection);

      expect(outputFiles.find((file) => file.fileName === '@tokens.scss')?.content).toBe(
        "@forward 'global-tokens';\n@forward 'themes';\n",
      );
      expect(outputFiles.find((file) => file.path === './js/' && file.fileName === 'index.ts')?.content).toBe(
        "export * from './global-tokens';\nexport * from './themes';\n",
      );
      expect(outputFiles.some((file) => file.path.includes('devices'))).toBe(false);
    });

    it('should generate output files by themes', async () => {
      const deviceToken = { ...(exampleDeviceTokens.get('stringRef1') as DesignToken), id: 'stringRef1' };
      const tokens = [...Array.from(exampleDimensionAndStringTokens.values()), deviceToken];

      const themes: Theme[] = [
        { id: 'theme-light-id', name: 'theme-light', collection: CollectionKind.Color },
        { id: 'theme-light-inverted-id', name: 'theme-light-inverted', collection: CollectionKind.Color },
        { id: 'mobile-id', name: 'mobile', codeName: 'mobile', collection: CollectionKind.Devices, device: 'mobile' },
        {
          id: 'desktop-id',
          name: 'desktop',
          codeName: 'desktop',
          collection: CollectionKind.Devices,
          device: 'desktop',
        },
      ];
      const [themeLight, themeLightInverted, mobile, desktop] = themes;

      const collection: TokenCollection = {
        tokens,
        themedTokens: [
          {
            theme: themeLight,
            tokens: [{ ...deviceToken, metadata: { ...deviceToken.metadata, theme: 'theme-light' } }],
          },
          {
            theme: themeLightInverted,
            tokens: [{ ...deviceToken, metadata: { ...deviceToken.metadata, theme: 'theme-light-inverted' } }],
          },
        ],
        deviceTokens: [
          { ...deviceToken, metadata: { ...deviceToken.metadata, device: 'mobile' } },
          { ...deviceToken, metadata: { ...deviceToken.metadata, device: 'desktop' } },
        ],
        groups: [],
        themes,
        devices: [
          { name: 'mobile', themeId: mobile.id },
          { name: 'desktop', themeId: desktop.id },
        ],
        metadata: { source: 'test', fetchedAt: new Date() },
      };
      const outputFiles = generateOutputFilesByThemes(collection);

      expect(outputFiles).toStrictEqual([
        // Global files
        { path: './scss/global-tokens/', fileName: '_borders.scss', content: emptyFile },
        { path: './scss/global-tokens/', fileName: '_other.scss', content: mockedExpectedResult },
        { path: './scss/global-tokens/', fileName: '_radii.scss', content: emptyFile },
        { path: './scss/global-tokens/', fileName: '_spacing.scss', content: emptyFile },
        { path: './scss/global-tokens/', fileName: '_shadows.scss', content: emptyFile },
        { path: './scss/global-tokens/', fileName: '_gradients.scss', content: emptyFile },
        { path: './scss/global-tokens/', fileName: '_typography.scss', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'borders.ts', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'other.ts', content: mockedTsFile },
        { path: './js/global-tokens/', fileName: 'radii.ts', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'spacing.ts', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'shadows.ts', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'gradients.ts', content: emptyFile },
        { path: './js/global-tokens/', fileName: 'typography.ts', content: emptyFile },
        // Global barrel files
        { path: './scss/global-tokens/', fileName: 'index.scss', content: barrelFile },
        { path: './js/global-tokens/', fileName: 'index.ts', content: barrelJsFile },
        // Root barrel files
        {
          path: './scss/',
          fileName: '@tokens.scss',
          content: "@forward 'devices';\n@forward 'global-tokens';\n@forward 'themes';\n",
        },
        {
          path: './js/',
          fileName: 'index.ts',
          content: "export * from './devices';\nexport * from './global-tokens';\nexport * from './themes';\n",
        },
        // Themes files
        { path: './scss/themes/theme-light/', fileName: '_colors.scss', content: mockedColorTokensFile },
        { path: './scss/themes/theme-light/', fileName: '_shadows.scss', content: mockedShadowTokensFile },
        { path: './js/themes/theme-light/', fileName: 'colors.ts', content: emptyFile },
        { path: './js/themes/theme-light/', fileName: 'shadows.ts', content: emptyFile },
        { path: './scss/themes/theme-light/', fileName: 'index.scss', content: barrelThemeFile },
        { path: './js/themes/theme-light/', fileName: 'index.ts', content: barrelJsThemeFile },
        { path: './scss/themes/theme-light-inverted/', fileName: '_colors.scss', content: mockedColorTokensFile },
        { path: './scss/themes/theme-light-inverted/', fileName: '_shadows.scss', content: mockedShadowTokensFile },
        { path: './js/themes/theme-light-inverted/', fileName: 'colors.ts', content: emptyFile },
        { path: './js/themes/theme-light-inverted/', fileName: 'shadows.ts', content: emptyFile },
        { path: './scss/themes/theme-light-inverted/', fileName: 'index.scss', content: barrelThemeFile },
        { path: './js/themes/theme-light-inverted/', fileName: 'index.ts', content: barrelJsThemeFile },
        // Themes root barrel files
        { path: './scss/', fileName: '@themes.scss', content: mockedRootThemeFile },
        { path: './js/themes/', fileName: 'index.ts', content: mockedRootThemeJsFile },
        { path: './scss/themes/', fileName: 'index.scss', content: barrelColorTokensFile },
        { path: './scss/themes/', fileName: '_color-tokens.scss', content: emptyFile },
        { path: './scss/themes/', fileName: '_shadow-tokens.scss', content: emptyFile },
        { path: './js/themes/', fileName: 'colorTokens.ts', content: emptyFile },
        { path: './js/themes/', fileName: 'shadowTokens.ts', content: emptyFile },
        // Devices root barrel files
        { path: './scss/devices/', fileName: '_devices.scss', content: mockedExpectedDeviceResult },
        { path: './js/devices/', fileName: 'devices.ts', content: mockedDeviceTsFile },
        { path: './scss/devices/', fileName: 'index.scss', content: "@forward 'devices';\n" },
        { path: './js/devices/', fileName: 'index.ts', content: "export * from './devices';\n" },
      ]);
    });
  });

  describe('generateFiles', () => {
    it('should generate files', () => {
      const tokens = Array.from(exampleDimensionAndStringTokens.values());
      const files = generateFiles({
        tokens,
        tokenIndex: createTokenIndex([]),
        filesData: nonThemedFilesData,
      });

      expect(files).toStrictEqual([
        {
          fileName: 'borders',
          content: emptyFile,
        },
        { fileName: 'other', content: mockedExpectedResult },
        { fileName: 'radii', content: emptyFile },
        { fileName: 'spacing', content: emptyFile },
        { fileName: 'shadows', content: emptyFile },
        { fileName: 'gradients', content: emptyFile },
        { fileName: 'typography', content: emptyFile },
      ]);
    });
  });

  describe('generateBarrelFile', () => {
    const dataProvider = [
      {
        files: [{ fileName: 'borders', content: emptyFile }],
        description: 'should generate barrel file with one file',
        expectedBarrelFile: "@forward 'borders';\n",
      },
      {
        files: [
          { fileName: 'borders', content: emptyFile },
          { fileName: 'other', content: mockedExpectedResult },
        ],
        description: 'should generate barrel file with multiple files',
        expectedBarrelFile: "@forward 'borders';\n@forward 'other';\n",
      },
      {
        files: [
          { fileName: 'borders', content: emptyFile },
          { fileName: 'other', content: mockedExpectedResult },
        ],
        description: 'should generate barrel file with one file with js output',
        hasJsOutput: true,
        expectedBarrelFile: "export * from './borders';\nexport * from './other';\n",
      },
    ];

    it.each(dataProvider)('$description', ({ files, expectedBarrelFile, hasJsOutput }) => {
      const mockedBarrelFile = generateBarrelFile(files, { hasJsOutput });

      expect(mockedBarrelFile).toBe(expectedBarrelFile);
    });
  });

  describe('generateThemesRootFile', () => {
    it('should generate themes root file content', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateThemesRootFile(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: false });

      expect(content).toBe(mockedRootThemeFile);
    });

    it('should generate themes root file content with js output', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateThemesRootFile(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: true });

      expect(content).toBe(mockedRootOnlyThemeJsFile);
    });
  });

  describe('generateRootThemesFileContent', () => {
    it('should generate root themes file content', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateRootThemesFileContent(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: false });

      expect(content).toBe(mockedThemeRootFileContent);
    });

    it('should generate root themes file content with js output', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateRootThemesFileContent(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: true });

      expect(content).toBe(
        'themeLight: {\ntokens: themeLight,\n},\nthemeLightInverted: {\ntokens: themeLightInverted,\n},',
      );
    });
  });

  describe('generateRootThemesFileImports', () => {
    it('should generate root themes file imports', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateRootThemesFileImports(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: false });

      expect(content).toBe("@use 'themes/theme-light';\n@use 'themes/theme-light-inverted';");
    });

    it('should generate root themes file imports with js output', () => {
      const themes = [{ name: 'theme-light' }, { name: 'theme-light-inverted' }];
      const content = generateRootThemesFileImports(themes as Array<Pick<Theme, 'name'>>, { hasJsOutput: true });

      expect(content).toBe(
        "import * as themeLight from './theme-light';\nimport * as themeLightInverted from './theme-light-inverted';",
      );
    });
  });

  describe('jsImportStatement', () => {
    it('should generate js import statement', () => {
      const content = jsImportStatement('theme-light');

      expect(content).toBe("import * as themeLight from './theme-light';");
    });
  });

  describe('scssImportStatement', () => {
    it('should generate scss import statement', () => {
      const content = scssImportStatement('theme-light');

      expect(content).toBe("@use 'themes/theme-light';");
    });
  });
});
