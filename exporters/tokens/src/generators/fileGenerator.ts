import { FileData } from '../config/fileConfig';
import { THEMES_DIRECTORY } from '../constants';
import { formattingConfig, indentAndFormat } from '../formatters/stylesFormatter';
import { toCamelCase } from '../helpers/stringHelper';
import type { FormatGenerator } from '../formats';
import type {
  FontReplacement,
  FontSizeBaseMap,
  DesignToken,
  DeviceDimensionMap,
  Theme,
  TokenIndex,
} from '../core/types';
import { generateFileContent } from './contentGenerator';

/** The syntax a file is generated in: SCSS by default, JS (TypeScript) with `hasJsOutput`. */
type OutputSyntaxOptions = { hasJsOutput?: boolean };

/** The part of a theme the generated files need. */
type ThemeName = Pick<Theme, 'name'>;

type GenerateFilesOptions = {
  tokens: Array<DesignToken>;
  tokenIndex: TokenIndex;
  filesData: FileData[];
  deviceDimensions?: DeviceDimensionMap;
  format: FormatGenerator;
  fontSizeBaseMap?: FontSizeBaseMap;
  fontReplacements?: FontReplacement[];
};

export const generateFiles = ({
  tokens,
  tokenIndex,
  filesData,
  deviceDimensions,
  format,
  fontSizeBaseMap,
  fontReplacements,
}: GenerateFilesOptions) => {
  return filesData.map((fileData) => {
    const fileContent = generateFileContent({
      tokens,
      tokenIndex,
      fileData,
      format,
      deviceDimensions,
      fontSizeBaseMapOverride: fontSizeBaseMap,
      fontReplacements,
    });
    const fileName = format.outputName(fileData.fileName);

    return {
      fileName,
      ...fileContent,
    };
  });
};

export const generateBarrelFile = (
  files: { fileName: string; content: string }[],
  { hasJsOutput = false }: OutputSyntaxOptions = {},
) => {
  return `${files
    .map((file) => {
      const fileExtension = hasJsOutput ? 'ts' : 'scss';
      const baseName = file.fileName.replace(/^_/, '').replace(new RegExp(`\\.${fileExtension}$`), '');

      return hasJsOutput ? `export * from './${baseName}';` : `@forward '${baseName}';`;
    })
    .sort()
    .join('\n')}\n`;
};

export const jsImportStatement = (name: string) => {
  return `import * as ${toCamelCase(name)} from './${name}';`;
};

export const scssImportStatement = (name: string) => `@use '${THEMES_DIRECTORY}/${name}';`;

export const prepareImportStatementCallback = ({ hasJsOutput = false }: OutputSyntaxOptions = {}) => {
  return (theme: ThemeName) => (hasJsOutput ? jsImportStatement(theme.name) : scssImportStatement(theme.name));
};

export const generateRootThemesFileImports = (
  themes: ThemeName[],
  { hasJsOutput = false }: OutputSyntaxOptions = {},
): string => {
  return themes.map(prepareImportStatementCallback({ hasJsOutput })).join('\n');
};

export const generateRootThemesFileContent = (
  themes: ThemeName[],
  { hasJsOutput = false }: OutputSyntaxOptions = {},
): string => {
  return themes
    .map((theme) => {
      const variables = `variables: meta.module-variables(${theme.name}),\n`;
      const mixins = `mixins: meta.module-mixins(${theme.name}),\n`;

      return hasJsOutput
        ? `${toCamelCase(theme.name)}: {\ntokens: ${toCamelCase(theme.name)},\n},`
        : `${theme.name}: (\n${variables}${mixins}),`;
    })
    .join('\n');
};

export const generateThemesRootFile = (
  themes: ThemeName[],
  { hasJsOutput = false }: OutputSyntaxOptions = {},
): string => {
  const imports = generateRootThemesFileImports(themes, { hasJsOutput });
  const themesContent = generateRootThemesFileContent(themes, { hasJsOutput });
  const defaultThemeNote = '// The first theme is the default theme, as the left column in the Figma table.';
  const stylesObjectWrapper = hasJsOutput ? 'export const themes = {\n' : '$themes: (\n';
  const sassMetaImport = hasJsOutput ? '' : "@use 'sass:meta';\n";
  const content = `${sassMetaImport}${imports}\n\n${defaultThemeNote}\n${stylesObjectWrapper}${themesContent}\n${hasJsOutput ? '};\n' : ');\n'}`;

  return indentAndFormat(content, hasJsOutput ? formattingConfig.js : formattingConfig.scss);
};
