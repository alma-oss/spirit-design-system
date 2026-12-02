import { commonThemedFilesData } from '../config/fileConfig';
import { INDEX_SCSS_FILE, SCSS_DIRECTORY, THEMES_DIRECTORY, THEMES_SCSS_FILE, TOKENS_SCSS_FILE } from '../constants';
import type { OutputFile } from '../core/types';
import { generateBarrelFile, generateFiles, generateThemesRootFile } from '../generators/fileGenerator';
import type { FormatGenerator } from './Format';
import { outputPath } from './paths';

const toPartials = (files: Array<{ fileName: string; content: string }>, path: string): OutputFile[] =>
  files.map(({ fileName, content }) => ({ path, fileName: `_${fileName}.scss`, content }));

/** SCSS partials with `@forward` barrel files. */
export const scssFormat: FormatGenerator = {
  directory: SCSS_DIRECTORY,

  generateSection: ({ tokens, filesData, segments }, context) => {
    const path = outputPath(SCSS_DIRECTORY, ...segments);
    const files = generateFiles({ tokens, filesData, ...context });

    return [...toPartials(files, path), { path, fileName: INDEX_SCSS_FILE, content: generateBarrelFile(files) }];
  },

  generateRootBarrel: (directories) => ({
    path: outputPath(SCSS_DIRECTORY),
    fileName: TOKENS_SCSS_FILE,
    content: generateBarrelFile(directories.map((fileName) => ({ fileName, content: '' }))),
  }),

  generateCommonThemeFiles: (themes, colorTokens, context) => {
    const themesPath = outputPath(SCSS_DIRECTORY, THEMES_DIRECTORY);
    const files = generateFiles({ tokens: colorTokens, filesData: commonThemedFilesData, ...context });

    return [
      { path: outputPath(SCSS_DIRECTORY), fileName: THEMES_SCSS_FILE, content: generateThemesRootFile(themes) },
      { path: themesPath, fileName: INDEX_SCSS_FILE, content: generateBarrelFile(files) },
      ...toPartials(files, themesPath),
    ];
  },
};
