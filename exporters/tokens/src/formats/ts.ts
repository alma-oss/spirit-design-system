import { commonThemedFilesData } from '../config/fileConfig';
import { COLOR_JS_SUFFIX, INDEX_TS_FILE, JS_DIRECTORY, THEMES_DIRECTORY } from '../constants';
import type { OutputFile } from '../core/types';
import { formattingConfig, indentAndFormat } from '../formatters/stylesFormatter';
import { formatJsTypographyStyle } from '../formatters/typographyFormatter';
import { generateJsObjectOutput } from '../generators/contentGenerator';
import { toCamelCase } from '../helpers/stringHelper';
import { generateBarrelFile, generateFiles, generateThemesRootFile } from '../generators/fileGenerator';
import type { FormatGenerator } from './Format';
import { outputPath } from './paths';

const toModules = (files: Array<{ fileName: string; content: string }>, path: string): OutputFile[] =>
  files.map(({ fileName, content }) => ({ path, fileName: `${fileName}.ts`, content }));

/** TypeScript modules with `export *` barrel files. */
export const tsFormat: FormatGenerator = {
  directory: JS_DIRECTORY,
  colorGroupSuffix: COLOR_JS_SUFFIX,
  outputName: toCamelCase,
  variableName: toCamelCase,
  rootKey: (name) => name,
  deviceName: toCamelCase,
  declaration: (name, value) =>
    `export const ${toCamelCase(name)} = ${typeof value === 'number' ? value : `'${value}'`};`,
  referenceDeclaration: (name, reference) => tsFormat.declaration(name, reference),
  formatCode: (content) => indentAndFormat(content, formattingConfig.js),
  typographyStyle: formatJsTypographyStyle,
  objectsOutput: generateJsObjectOutput,
  generateMixin: () => '',

  generateSection: ({ tokens, filesData, segments }, context) => {
    const path = outputPath(JS_DIRECTORY, ...segments);
    const files = generateFiles({ tokens, filesData, format: tsFormat, ...context });

    return [
      ...toModules(files, path),
      { path, fileName: INDEX_TS_FILE, content: generateBarrelFile(files, { hasJsOutput: true }) },
    ];
  },

  generateRootBarrel: (directories) => ({
    path: outputPath(JS_DIRECTORY),
    fileName: INDEX_TS_FILE,
    content: generateBarrelFile(
      directories.map((fileName) => ({ fileName, content: '' })),
      { hasJsOutput: true },
    ),
  }),

  generateCommonThemeFiles: (themes, colorTokens, context) => {
    const themesPath = outputPath(JS_DIRECTORY, THEMES_DIRECTORY);
    const files = generateFiles({
      tokens: colorTokens,
      filesData: commonThemedFilesData,
      format: tsFormat,
      ...context,
    });
    // The themes root file and the barrel of the common files share the one `index.ts`
    const indexContent = [
      generateThemesRootFile(themes, { hasJsOutput: true }),
      generateBarrelFile(files, { hasJsOutput: true }),
    ].join('\n');

    return [{ path: themesPath, fileName: INDEX_TS_FILE, content: indexContent }, ...toModules(files, themesPath)];
  },
};
