import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getContentRoot } from '@local/domains/content/paths';
import { alphaScaleSections, colorScaleSections } from '@local/domains/tokens';
import {
  type ColorPaletteData,
  parseColorPalette,
  toColorPaletteData,
  toColorScales,
} from '../utils/parseColorPalette';

export const COLOR_PALETTE_FILE = 'design/colors/primitives.md';

export const fetchColorPalette = async (contentRoot = getContentRoot()): Promise<ColorPaletteData> => {
  const source = parseColorPalette(await readFile(path.join(contentRoot, COLOR_PALETTE_FILE), 'utf8'));
  const scales = toColorScales(colorScaleSections(), alphaScaleSections(), source.alphaDescription);

  return toColorPaletteData({ ...source, scales });
};
