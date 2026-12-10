// Every section of the docsite has its own color. Add a new section here and give it an icon in `PageLabel`.
const SECTION_COLORS = {
  spirit: '#2e8172',
  design: '#4dd7be',
  code: '#3372cf',
} as const;

export type PageSection = keyof typeof SECTION_COLORS;

/**
 * The color of a section, for the parts of the page that take it, like the label square and the typed word.
 *
 * @param section The section of the docsite.
 * @returns {string} The color as a hex value.
 */
export const getSectionColor = (section: PageSection) => SECTION_COLORS[section];
