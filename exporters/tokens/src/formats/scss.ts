import { commonThemedFilesData } from '../config/fileConfig';
import {
  COLOR_SCSS_SUFFIX,
  INDEX_SCSS_FILE,
  SCSS_DIRECTORY,
  THEMES_DIRECTORY,
  THEMES_SCSS_FILE,
  TOKENS_SCSS_FILE,
} from '../constants';
import type { OutputFile, Theme } from '../core/types';
import { formattingConfig, indentAndFormat } from '../formatters/stylesFormatter';
import { formatScssTypographyStyle } from '../formatters/typographyFormatter';
import { generateScssObjectOutput } from '../generators/contentGenerator';
import { generateFiles } from '../generators/fileGenerator';
import { generateMixinFromTokens } from '../generators/mixinGenerator';
import { generateBarrelContent } from './barrel';
import type { FormatGenerator } from './Format';
import { outputPath } from './paths';

/** The part of a theme the generated files need. */
type ThemeName = Pick<Theme, 'name'>;

type NamedFile = { fileName: string };

const toPartials = (files: Array<{ fileName: string; content: string }>, path: string): OutputFile[] =>
  files.map(({ fileName, content }) => ({ path, fileName: `_${fileName}.scss`, content }));

export const generateScssBarrelFile = (files: NamedFile[]): string =>
  generateBarrelContent(files, 'scss', (baseName) => `@forward '${baseName}';`);

export const scssImportStatement = (name: string): string => `@use '${THEMES_DIRECTORY}/${name}';`;

export const generateScssRootThemesFileImports = (themes: ThemeName[]): string =>
  themes.map((theme) => scssImportStatement(theme.name)).join('\n');

export const generateScssRootThemesFileContent = (themes: ThemeName[]): string =>
  themes
    .map(
      ({ name }) => `${name}: (\nvariables: meta.module-variables(${name}),\nmixins: meta.module-mixins(${name}),\n),`,
    )
    .join('\n');

export const generateScssThemesRootFile = (themes: ThemeName[]): string => {
  const defaultThemeNote = '// The first theme is the default theme, as the left column in the Figma table.';
  const imports = generateScssRootThemesFileImports(themes);
  const content = `@use 'sass:meta';\n${imports}\n\n${defaultThemeNote}\n$themes: (\n${generateScssRootThemesFileContent(themes)}\n);\n`;

  return indentAndFormat(content, formattingConfig.scss);
};

/** SCSS partials with `@forward` barrel files. */
export const scssFormat: FormatGenerator = {
  directory: SCSS_DIRECTORY,
  colorGroupSuffix: COLOR_SCSS_SUFFIX,
  outputName: (name) => name,
  variableName: (name) => `$${name}`,
  rootKey: (name) => `$${name}`,
  deviceName: (name) => name.toLowerCase(),
  declaration: (name, value) => `$${name}: ${value} !default;`,
  referenceDeclaration: (name, reference) => `$${name}: ${reference};`,
  formatCode: (content) => indentAndFormat(content, formattingConfig.scss),
  typographyStyle: formatScssTypographyStyle,
  objectsOutput: generateScssObjectOutput,
  generateMixin: generateMixinFromTokens,

  generateSection: ({ tokens, filesData, segments }, context) => {
    const path = outputPath(SCSS_DIRECTORY, ...segments);
    const files = generateFiles({ tokens, filesData, format: scssFormat, ...context });

    return [...toPartials(files, path), { path, fileName: INDEX_SCSS_FILE, content: generateScssBarrelFile(files) }];
  },

  generateRootBarrel: (directories) => ({
    path: outputPath(SCSS_DIRECTORY),
    fileName: TOKENS_SCSS_FILE,
    content: generateScssBarrelFile(directories.map((fileName) => ({ fileName }))),
  }),

  generateCommonThemeFiles: (themes, colorTokens, context) => {
    const themesPath = outputPath(SCSS_DIRECTORY, THEMES_DIRECTORY);
    const files = generateFiles({
      tokens: colorTokens,
      filesData: commonThemedFilesData,
      format: scssFormat,
      ...context,
    });

    return [
      { path: outputPath(SCSS_DIRECTORY), fileName: THEMES_SCSS_FILE, content: generateScssThemesRootFile(themes) },
      { path: themesPath, fileName: INDEX_SCSS_FILE, content: generateScssBarrelFile(files) },
      ...toPartials(files, themesPath),
    ];
  },
};
