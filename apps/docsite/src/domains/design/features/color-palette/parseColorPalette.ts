import { parseCanonicalFrontmatter } from '@local/domains/content/parseFrontmatter';

export interface ColorShade {
  /** The step of the scale, e.g. `100` or `1000`. */
  shade: string;
  /** The color as written in the source, e.g. `#7847ff` or `rgba(26,27,27,0.5)`. */
  value: string;
}

export interface ColorScaleGroup {
  name: string;
  description: string;
}

export interface ColorScale {
  name: string;
  slug: string;
  /** Set when the scale sits under a level 2 heading of the source, e.g. the Alpha scales. */
  group?: ColorScaleGroup;
  shades: ColorShade[];
}

export interface ColorPalette {
  title: string;
  /** Paragraphs above the first heading. */
  intro: string[];
  scales: ColorScale[];
}

/** The step every solid scale is built around. Its value is the color itself, e.g. `purple-1000` is Purple. */
export const BASE_SHADE = '1000';

const GROUP_HEADING = /^##\s+(.+)$/;
const SCALE_HEADING = /^###\s+(.+)$/;
const SHADE = /^\d+$/;
const LINK_BLOCK_START = '[';
const LINK_BLOCK_END = '](';

export const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/**
 * Reads the color scales from the palette Page. The Page lists every scale under a level 3 heading
 * as alternating lines of a shade and its value. A level 2 heading with a paragraph opens a group of scales.
 * Captions under a scale heading and link blocks are not part of the palette and are skipped.
 *
 * @param raw
 */
export const parseColorPalette = (raw: string): ColorPalette => {
  const { data, body } = parseCanonicalFrontmatter(raw);
  const palette: ColorPalette = { title: data.title, intro: [], scales: [] };
  let group: ColorScaleGroup | undefined;
  let scale: ColorScale | undefined;
  let pendingShade: string | undefined;
  let isInLinkBlock = false;

  body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      if (isInLinkBlock) {
        isInLinkBlock = !line.startsWith(LINK_BLOCK_END);

        return;
      }

      if (line === LINK_BLOCK_START) {
        isInLinkBlock = true;

        return;
      }

      const scaleName = SCALE_HEADING.exec(line)?.[1];
      const groupName = GROUP_HEADING.exec(line)?.[1];

      if (scaleName) {
        scale = { name: scaleName, slug: toSlug(scaleName), ...(group ? { group } : {}), shades: [] };
        pendingShade = undefined;
        palette.scales.push(scale);
      } else if (groupName) {
        group = { name: groupName, description: '' };
        scale = undefined;
      } else if (scale && pendingShade) {
        scale.shades.push({ shade: pendingShade, value: line });
        pendingShade = undefined;
      } else if (scale && SHADE.test(line)) {
        pendingShade = line;
      } else if (!scale && group) {
        group.description = [group.description, line].filter(Boolean).join(' ');
      } else if (!scale) {
        palette.intro.push(line);
      }
    });

  return palette;
};

/**
 * The base color of every solid scale. Grouped scales (Alpha) have no base color.
 *
 * @param palette
 */
export const getBaseColors = (palette: ColorPalette): ColorShade[] =>
  palette.scales.flatMap((scale) => {
    const base = scale.group ? undefined : scale.shades.find(({ shade }) => shade === BASE_SHADE);

    return base ? [{ shade: scale.name, value: base.value }] : [];
  });
