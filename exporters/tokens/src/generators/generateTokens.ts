import { devicesFilesData, nonThemedFilesData, themedFilesData } from '../config/fileConfig';
import { DEVICES_DIRECTORY, GLOBAL_DIRECTORY, THEMES_DIRECTORY } from '../constants';
import { splitTokens } from '../core/splitTokens';
import { createTokenIndex } from '../core/tokenIndex';
import type { FontReplacement, OutputFile, TokenCollection } from '../core/types';
import { type Format, type GenerationContext, resolveFormat } from '../formats';
import { buildDeviceDimensionMap } from '../helpers/deviceDimensionHelper';
import { getFontSizeBaseMap } from '../helpers/unitHelper';

export const DEFAULT_FORMATS: Format[] = ['scss', 'ts'];

export type GenerateTokensOptions = {
  /** Names of the output formats to generate, both of them by default. */
  formats?: readonly string[];
  /** Replacements of the font family of the typography styles, as the entry got them. */
  fontReplacements?: FontReplacement[];
};

/**
 * Generates the files of the tokens of a collection in the requested formats, lazily: a file is generated when the
 * caller asks for the next one, so a writer can write the files as they come.
 *
 * @param collection - Tokens in the internal model, as a source adapter fetched them
 * @param options
 * @param options.formats - Names of the output formats, see `formats`
 * @param options.fontReplacements - Replacements of the font family of the typography styles
 * @yields The generated files, one at a time
 * @throws {Error} For an unknown format, before any file is generated
 */
export function* generateTokens(
  collection: TokenCollection,
  { formats = DEFAULT_FORMATS, fontReplacements = [] }: GenerateTokensOptions = {},
): Generator<OutputFile, void, undefined> {
  const generators = formats.map(resolveFormat);
  const { globalTokens, colorTokens, themes, deviceTokens } = splitTokens(collection);
  const context: GenerationContext = {
    tokenIndex: createTokenIndex(collection.tokens),
    deviceDimensions: buildDeviceDimensionMap(deviceTokens),
    fontSizeBaseMap: getFontSizeBaseMap(deviceTokens),
    fontReplacements,
  };
  const hasDevices = deviceTokens.length > 0;
  const rootDirectories = [...(hasDevices ? [DEVICES_DIRECTORY] : []), GLOBAL_DIRECTORY, THEMES_DIRECTORY];

  for (const generator of generators) {
    yield* generator.generateSection(
      { tokens: globalTokens, filesData: nonThemedFilesData, segments: [GLOBAL_DIRECTORY] },
      context,
    );
    yield generator.generateRootBarrel(rootDirectories);

    for (const { theme, tokens } of themes) {
      yield* generator.generateSection(
        { tokens, filesData: themedFilesData, segments: [THEMES_DIRECTORY, theme.name] },
        context,
      );
    }

    yield* generator.generateCommonThemeFiles(
      themes.map(({ theme }) => theme),
      colorTokens,
      context,
    );

    if (hasDevices) {
      yield* generator.generateSection(
        { tokens: deviceTokens, filesData: devicesFilesData, segments: [DEVICES_DIRECTORY] },
        context,
      );
    }
  }
}

/**
 * Generates all output files, in both syntaxes, of the tokens of a collection.
 *
 * @deprecated A compatibility call until the entries use `generateTokens` and a writer.
 * @param collection
 * @param options
 */
export const generateOutputFilesByThemes = (
  collection: TokenCollection,
  options: Pick<GenerateTokensOptions, 'fontReplacements'> = {},
): OutputFile[] => Array.from(generateTokens(collection, options));
