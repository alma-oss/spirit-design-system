import type { FileData } from '../config/fileConfig';
import type {
  DesignToken,
  DeviceDimensionMap,
  FontReplacement,
  FontSizeBaseMap,
  OutputFile,
  StylesObjectType,
  Theme,
  TokenIndex,
  TypographyStyle,
} from '../core/types';

/** What a format needs to render any set of tokens, the same for every file of one run. */
export type GenerationContext = {
  tokenIndex: TokenIndex;
  deviceDimensions: DeviceDimensionMap;
  fontSizeBaseMap: FontSizeBaseMap;
  fontReplacements: FontReplacement[];
};

/** A set of tokens that is generated into the files of one directory, e.g. the global tokens or one theme. */
export type Section = {
  tokens: DesignToken[];
  filesData: FileData[];
  /** Directories of the section inside of the root directory of a format, e.g. `['themes', 'light']`. */
  segments: string[];
};

/**
 * One output format (e.g. SCSS, TypeScript). It owns everything that differs between the formats: names of the files,
 * their directories, barrel files, and the syntax of the content. What is shared (splitting the tokens into sections,
 * deciding which sections exist) is done once for all the formats in `generateTokens`.
 */
export interface FormatGenerator {
  /** Root directory of the format in the output, e.g. `scss`. */
  readonly directory: string;

  /** Suffix of the root key of a group of colors, e.g. `-colors` in SCSS, `Colors` in TypeScript. */
  readonly colorGroupSuffix: string;

  /** A name in the casing of the format, e.g. `font-size` stays as it is in SCSS and is `fontSize` in TypeScript. */
  outputName(name: string): string;

  /** The reference to a variable of a name, e.g. `$name` in SCSS, `name` in TypeScript. */
  variableName(name: string): string;

  /** The name of a root key of a styles object, e.g. `$colors` in SCSS, `colors` in TypeScript. */
  rootKey(name: string): string;

  /** The name of a device (e.g. `Mobile`) in the casing of the format. */
  deviceName(name: string): string;

  /** The declaration of a variable with a value: a SCSS variable with a default, a TypeScript constant. */
  declaration(name: string, value: string | number): string;

  /** The declaration of a variable with a reference to another variable, e.g. a CSS custom property. */
  referenceDeclaration(name: string, reference: string): string;

  /** The content of a file, indented by the nesting of its brackets. */
  formatCode(content: string): string;

  /** A typography style as the value of a key of a styles object. */
  typographyStyle(style: TypographyStyle): string;

  /** A styles object as the declarations of its root keys. */
  objectsOutput(stylesObject: StylesObjectType): string;

  /** A mixin that sets the tokens as CSS custom properties, an empty string for a format without mixins. */
  generateMixin(
    tokens: DesignToken[],
    tokenPrefix: string,
    hasParentPrefix: boolean,
    sortByNumValue: boolean,
    mixinName: string,
    variablePrefix: string,
  ): string;

  /** The files of a section and their barrel file, the barrel file as the last one. */
  generateSection(section: Section, context: GenerationContext): OutputFile[];

  /** The barrel file of the root directory, re-exporting the directories of the sections. */
  generateRootBarrel(directories: string[]): OutputFile;

  /** The root themes file and the files common to all themes, generated from the color tokens. */
  generateCommonThemeFiles(themes: Theme[], colorTokens: DesignToken[], context: GenerationContext): OutputFile[];
}
