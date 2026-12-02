import { commonThemedFilesData } from '../config/fileConfig';
import {
  COLOR_SCSS_SUFFIX,
  INDEX_SCSS_FILE,
  SCSS_DIRECTORY,
  THEMES_DIRECTORY,
  THEMES_SCSS_FILE,
  TOKENS_SCSS_FILE,
} from '../constants';
import type { OutputFile } from '../core/types';
import { formattingConfig, indentAndFormat } from '../formatters/stylesFormatter';
import { formatScssTypographyStyle } from '../formatters/typographyFormatter';
import { generateScssObjectOutput } from '../generators/contentGenerator';
import { generateMixinFromTokens } from '../generators/mixinGenerator';
import { generateBarrelFile, generateFiles, generateThemesRootFile } from '../generators/fileGenerator';
import type { FormatGenerator } from './Format';
import { outputPath } from './paths';

const toPartials = (files: Array<{ fileName: string; content: string }>, path: string): OutputFile[] =>
  files.map(({ fileName, content }) => ({ path, fileName: `_${fileName}.scss`, content }));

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

    return [...toPartials(files, path), { path, fileName: INDEX_SCSS_FILE, content: generateBarrelFile(files) }];
  },

  generateRootBarrel: (directories) => ({
    path: outputPath(SCSS_DIRECTORY),
    fileName: TOKENS_SCSS_FILE,
    content: generateBarrelFile(directories.map((fileName) => ({ fileName, content: '' }))),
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
      { path: outputPath(SCSS_DIRECTORY), fileName: THEMES_SCSS_FILE, content: generateThemesRootFile(themes) },
      { path: themesPath, fileName: INDEX_SCSS_FILE, content: generateBarrelFile(files) },
      ...toPartials(files, themesPath),
    ];
  },
};
