import type { FileData } from '../config/fileConfig';
import type {
  DesignToken,
  DeviceDimensionMap,
  FontReplacement,
  FontSizeBaseMap,
  OutputFile,
  Theme,
  TokenIndex,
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

  /** The files of a section and their barrel file, the barrel file as the last one. */
  generateSection(section: Section, context: GenerationContext): OutputFile[];

  /** The barrel file of the root directory, re-exporting the directories of the sections. */
  generateRootBarrel(directories: string[]): OutputFile;

  /** The root themes file and the files common to all themes, generated from the color tokens. */
  generateCommonThemeFiles(themes: Theme[], colorTokens: DesignToken[], context: GenerationContext): OutputFile[];
}
