import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getContentRoot } from '@local/domains/content/paths';
import { type ColorPalette, parseColorPalette } from './parseColorPalette';

export const COLOR_PALETTE_FILE = 'design/colors/primitives.md';

export const fetchColorPalette = async (contentRoot = getContentRoot()): Promise<ColorPalette> =>
  parseColorPalette(await readFile(path.join(contentRoot, COLOR_PALETTE_FILE), 'utf8'));
