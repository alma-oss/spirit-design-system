import { parseCanonicalFrontmatter } from '@local/domains/content/parseFrontmatter';
import { type TokenSection } from '@local/domains/tokens';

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
  /** Set when the scale belongs to a group of the Page, e.g. the Alpha scales. */
  group?: ColorScaleGroup;
  shades: ColorShade[];
}

/** What the palette Page says about the palette. The colors themselves come from the design tokens. */
export interface ColorPaletteSource {
  title: string;
  /** Paragraphs above the first heading. */
  intro: string[];
  /** Paragraphs under the Alpha heading. */
  alphaDescription: string;
  /** Names of the scales in the order of the circles in the cover art. */
  cover: string[];
  /** Short description of a scale by its name. */
  descriptions: Record<string, string>;
}

export interface ColorPalette extends ColorPaletteSource {
  scales: ColorScale[];
}

/** The step every solid scale is built around. Its value is the color itself, e.g. `purple-1000` is Purple. */
export const BASE_SHADE = '1000';

export const ALPHA_GROUP = 'Alpha';

const HEADING = /^#{1,6}\s+(.+)$/;
const LINK_BLOCK_START = '[';
const LINK_BLOCK_END = '](';
const COMPONENT_TAG = '<';

export const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const toStringList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

const toStringRecord = (value: unknown): Record<string, string> =>
  value && typeof value === 'object'
    ? Object.fromEntries(
        Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
      )
    : {};

/**
 * Reads the palette Page. The frontmatter lists the scales of the cover art and describes the scales,
 * the paragraph above the first heading is the intro, and the paragraph under the Alpha heading
 * describes the transparent scales. Components and link blocks are not part of the text and are skipped.
 *
 * @param raw
 */
export const parseColorPalette = (raw: string): ColorPaletteSource => {
  const { data, meta, body } = parseCanonicalFrontmatter(raw);
  const source: ColorPaletteSource = {
    title: data.title,
    intro: [],
    alphaDescription: '',
    cover: toStringList(meta.cover),
    descriptions: toStringRecord(meta.descriptions),
  };
  let section: string | undefined;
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

      const heading = HEADING.exec(line)?.[1];

      if (heading) {
        section = heading;
      } else if (line.startsWith(COMPONENT_TAG)) {
        // A component of the Page, e.g. the list of the scales, is not text.
      } else if (!section) {
        source.intro.push(line);
      } else if (section === ALPHA_GROUP) {
        source.alphaDescription = [source.alphaDescription, line].filter(Boolean).join(' ');
      }
    });

  return source;
};

const toShades = ({ title = '', tokens }: TokenSection): ColorShade[] =>
  tokens.flatMap((token) =>
    token.kind === 'single' ? [{ shade: token.name.slice(title.length + 1), value: token.value }] : [],
  );

/**
 * Turns the token sections of the color scales into the scales of the palette. The sections of the transparent
 * scales form the Alpha group.
 *
 * @param solid
 * @param alpha
 * @param alphaDescription
 */
export const toColorScales = (solid: TokenSection[], alpha: TokenSection[], alphaDescription = ''): ColorScale[] => [
  ...solid.map((section) => ({
    name: section.title ?? section.id,
    slug: section.id,
    shades: toShades(section),
  })),
  ...alpha.map((section) => ({
    name: section.title ?? section.id,
    slug: section.id,
    group: { name: ALPHA_GROUP, description: alphaDescription },
    shades: toShades(section),
  })),
];

/**
 * The base color of every solid scale. Grouped scales (Alpha) have no base color.
 *
 * @param palette
 */
export const getBaseColors = (palette: Pick<ColorPalette, 'scales'>): ColorShade[] =>
  palette.scales.flatMap((scale) => {
    const base = scale.group ? undefined : scale.shades.find(({ shade }) => shade === BASE_SHADE);

    return base ? [{ shade: scale.name, value: base.value }] : [];
  });

export interface ColorCardGroup {
  /** Subheading of the group. A card with a single group does not need one. */
  title?: string;
  id?: string;
  colors: ColorShade[];
  /** Prefix of every row name, e.g. `Purple` gives `Purple-100`. */
  namePrefix?: string;
}

export interface ColorCardData {
  id?: string;
  title: string;
  description?: string;
  groups: ColorCardGroup[];
}

/** What the palette Page shows: the hero and the cards, the first of them with the base colors of all scales. */
export interface ColorPaletteData {
  title: string;
  description: string;
  /** CSS colors of the circles in the cover art, in order. */
  coverColors: string[];
  cards: ColorCardData[];
}

// A solid scale is a card of its own. The scales of one group (Alpha) share a card and are its subgroups.
const toColorCards = (scales: ColorScale[], descriptions: Record<string, string>): ColorCardData[] =>
  scales.reduce<ColorCardData[]>((cards, { name, slug, group, shades }) => {
    const groupCard = group && cards.find(({ title }) => title === group.name);

    if (groupCard) {
      groupCard.groups.push({ title: name, id: slug, colors: shades, namePrefix: name });

      return cards;
    }

    return [
      ...cards,
      group
        ? {
            id: toSlug(group.name),
            title: group.name,
            description: group.description,
            groups: [{ title: name, id: slug, colors: shades, namePrefix: name }],
          }
        : {
            id: slug,
            title: name,
            description: descriptions[name],
            groups: [{ colors: shades, namePrefix: name }],
          },
    ];
  }, []);

/**
 * Prepares the palette for the Page: the base colors card, a card for every solid scale and a card
 * for the Alpha group, and the colors of the cover art.
 *
 * @param palette
 */
export const toColorPaletteData = (palette: ColorPalette): ColorPaletteData => {
  const baseColors = getBaseColors(palette);
  const [description = '', baseDescription = ''] = palette.intro;

  return {
    title: palette.title,
    description,
    coverColors: palette.cover.flatMap((name) => baseColors.find(({ shade }) => shade === name)?.value ?? []),
    cards: [
      { title: palette.title, description: baseDescription, groups: [{ colors: baseColors }] },
      ...toColorCards(palette.scales, palette.descriptions),
    ],
  };
};
