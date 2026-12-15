import type { SingleValueToken, TokenSection } from './types';

/**
 * Primitive color scales. They live in Figma only, not in `@alma-oss/spirit-design-tokens`,
 * so this file is their single copy in the repository.
 * Each scale lists its steps 100 to 1500: the lighter shades 100 to 900, then the base 1000 and the darker shades.
 */
// prettier-ignore
const COLOR_SCALES: Record<string, string[]> = {
  Cloudy: [
    '#f9f9f9', '#f2f2f2', '#e5e5e5', '#d9d9d9', '#cccccc', '#bfbfbf', '#b2b2b2', '#a5a5a5', '#999999',
    '#7f7f7f', '#727272', '#666666', '#535353', '#404040', '#202020',
  ],
  Purple: [
    '#f8f6ff', '#f1edff', '#e4daff', '#d6c8ff', '#c9b5ff', '#bba3ff', '#ae91ff', '#a07eff', '#936cff',
    '#7847ff', '#6c40e5', '#6039cc', '#4e2ea6', '#3c2480', '#1e1240',
  ],
  Green: [
    '#f5faf6', '#ecf5ed', '#d8ebdc', '#c5e1ca', '#b2d7b9', '#9ecda7', '#8bc395', '#78b984', '#65af72',
    '#3e9b4f', '#388b47', '#327c3f', '#286533', '#1f4e28', '#102714',
  ],
  Orange: [
    '#fef8f2', '#fef2e5', '#fce5cc', '#fbd8b2', '#facb99', '#f9be80', '#f7b166', '#f6a44d', '#f59733',
    '#f27d00', '#da7100', '#c26400', '#9d5100', '#793f00', '#3d1f00',
  ],
  Blue: [
    '#f2f7fd', '#e5f0fb', '#cce0f7', '#b2d1f3', '#99c2ef', '#80b2eb', '#66a3e8', '#4d94e4', '#3385e0',
    '#0066d8', '#005cc2', '#0052ad', '#00428c', '#00336c', '#001a36',
  ],
  Red: [
    '#fef2f2', '#fce5e5', '#facccc', '#f7b2b2', '#f49999', '#f18080', '#ef6666', '#ec4d4d', '#e93333',
    '#e40000', '#cd0000', '#b60000', '#940000', '#720000', '#390000',
  ],
  Yellow: [
    '#fffcf2', '#fff8e5', '#fff2cc', '#ffebb2', '#ffe599', '#ffdf80', '#ffd866', '#ffd24d', '#ffcb33',
    '#ffbe00', '#e5ab00', '#cc9800', '#a67c00', '#805f00', '#403000',
  ],
};

/** Black and white from step 0, each step 100 adding 5% opacity. */
const ALPHA_SCALES: Record<string, { rgb: string; lastStep: number }> = {
  'Alpha-dark': { rgb: '26,27,27', lastStep: 1100 },
  'Alpha-light': { rgb: '255,255,255', lastStep: 1000 },
};

const STEP = 100;
const OPACITY_STEPS_PER_UNIT = 20;

const scaleSection = (scale: string, steps: [step: number, value: string][]): TokenSection => ({
  id: scale.toLowerCase(),
  title: scale,
  tokens: steps.map(([step, value]): SingleValueToken => ({
    kind: 'single',
    name: `${scale.toLowerCase()}-${step}`,
    category: 'palette',
    value,
    cssValue: value,
  })),
});

/** One section for each color scale. */
export const colorScaleSections = (): TokenSection[] =>
  Object.entries(COLOR_SCALES).map(([scale, values]) =>
    scaleSection(
      scale,
      values.map((value, index) => [(index + 1) * STEP, value]),
    ),
  );

/** One section for each transparent black and white scale. */
export const alphaScaleSections = (): TokenSection[] =>
  Object.entries(ALPHA_SCALES).map(([scale, { rgb, lastStep }]) =>
    scaleSection(
      scale,
      Array.from({ length: lastStep / STEP + 1 }, (_, index) => [
        index * STEP,
        `rgba(${rgb},${index / OPACITY_STEPS_PER_UNIT})`,
      ]),
    ),
  );
