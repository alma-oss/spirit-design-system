import { commonThemedFilesData } from '../config/fileConfig';
import { COLOR_JS_SUFFIX, INDEX_TS_FILE, JS_DIRECTORY, THEMES_DIRECTORY } from '../constants';
import type { OutputFile, Theme } from '../core/types';
import { formattingConfig, indentAndFormat } from '../formatters/stylesFormatter';
import { formatJsTypographyStyle } from '../formatters/typographyFormatter';
import { generateJsObjectOutput } from '../generators/contentGenerator';
import { generateFiles } from '../generators/fileGenerator';
import { toCamelCase } from '../helpers/stringHelper';
import { generateBarrelContent } from './barrel';
import type { FormatGenerator } from './Format';
import { outputPath } from './paths';

/** The part of a theme the generated files need. */
type ThemeName = Pick<Theme, 'name'>;

type NamedFile = { fileName: string };

const toModules = (files: Array<{ fileName: string; content: string }>, path: string): OutputFile[] =>
  files.map(({ fileName, content }) => ({ path, fileName: `${fileName}.ts`, content }));

export const generateTsBarrelFile = (files: NamedFile[]): string =>
  generateBarrelContent(files, 'ts', (baseName) => `export * from './${baseName}';`);

export const jsImportStatement = (name: string): string => `import * as ${toCamelCase(name)} from './${name}';`;

export const generateTsRootThemesFileImports = (themes: ThemeName[]): string =>
  themes.map((theme) => jsImportStatement(theme.name)).join('\n');

export const generateTsRootThemesFileContent = (themes: ThemeName[]): string =>
  themes.map(({ name }) => `${toCamelCase(name)}: {\ntokens: ${toCamelCase(name)},\n},`).join('\n');

export const generateTsThemesRootFile = (themes: ThemeName[]): string => {
  const defaultThemeNote = '// The first theme is the default theme, as the left column in the Figma table.';
  const imports = generateTsRootThemesFileImports(themes);
  const content = `${imports}\n\n${defaultThemeNote}\nexport const themes = {\n${generateTsRootThemesFileContent(themes)}\n};\n`;

  return indentAndFormat(content, formattingConfig.js);
};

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

    return [...toModules(files, path), { path, fileName: INDEX_TS_FILE, content: generateTsBarrelFile(files) }];
  },

  generateRootBarrel: (directories) => ({
    path: outputPath(JS_DIRECTORY),
    fileName: INDEX_TS_FILE,
    content: generateTsBarrelFile(directories.map((fileName) => ({ fileName }))),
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
    const indexContent = [generateTsThemesRootFile(themes), generateTsBarrelFile(files)].join('\n');

    return [{ path: themesPath, fileName: INDEX_TS_FILE, content: indexContent }, ...toModules(files, themesPath)];
  },
};
