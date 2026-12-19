/**
 * Canonical Pages that the docsite renders from `@alma-oss/spirit-design-tokens`.
 * The extract skips them, so a re-run never overwrites their MDX token tags.
 * The paths are the ones the extract derives from the Supernova URLs, see `DOCSITE_OWNED_PATH_MOVES`
 * for the pages that live elsewhere in the repository.
 */
export const DOCSITE_OWNED_PATHS: ReadonlySet<string> = new Set([
  'docs/design/color-palette/palette.md',
  'docs/design/global-tokens/border/spirit-tokens.md',
  'docs/design/global-tokens/breakpoint/spirit-tokens.md',
  'docs/design/global-tokens/container/spirit-tokens.md',
  'docs/design/global-tokens/elevation-and-shadows/spirit-tokens.md',
  'docs/design/global-tokens/grid/spirit-tokens.md',
  'docs/design/global-tokens/radius/spirit-tokens.md',
  'docs/design/global-tokens/spacing/spirit-tokens.md',
  'docs/design/global-tokens/typography/device-tokens.md',
  'docs/design/global-tokens/typography/spirit-tokens.md',
  'docs/design/theme-tokens/accent.md',
  'docs/design/theme-tokens/background.md',
  'docs/design/theme-tokens/border.md',
  'docs/design/theme-tokens/component-button.md',
  'docs/design/theme-tokens/component-header.md',
  'docs/design/theme-tokens/component-navigation.md',
  'docs/design/theme-tokens/component-pagination.md',
  'docs/design/theme-tokens/component-pricing-plan.md',
  'docs/design/theme-tokens/component-toggle.md',
  'docs/design/theme-tokens/disabled.md',
  'docs/design/theme-tokens/emotion.md',
  'docs/design/theme-tokens/focus.md',
  'docs/design/theme-tokens/form-field.md',
  'docs/design/theme-tokens/gradient.md',
  'docs/design/theme-tokens/link.md',
  'docs/design/theme-tokens/neutral.md',
  'docs/design/theme-tokens/selected.md',
  'docs/design/theme-tokens/shadow.md',
  'docs/design/theme-tokens/text.md',
]);

/**
 * Canonical Pages that must stay absent from `docs/`: without an `index.md`, the docsite generates a page
 * listing the child pages of the folder. The extract skips them, so a re-run never recreates an empty page.
 */
export const DOCSITE_GENERATED_INDEX_PATHS: ReadonlySet<string> = new Set([
  'docs/design/global-tokens/border/index.md',
  'docs/design/global-tokens/breakpoint/index.md',
]);

/**
 * Docsite-owned pages that moved in the repository after the extract's path scheme was set,
 * as `[extract path prefix, repository path prefix]`. The prefixes cover only the pages in `DOCSITE_OWNED_PATHS`:
 * the prose pages next to them (`theme-tokens/themes/`) moved elsewhere and are not mapped.
 */
export const DOCSITE_OWNED_PATH_MOVES: ReadonlyArray<readonly [string, string]> = [
  ['docs/design/color-palette/palette.md', 'docs/design/colors/primitives.md'],
  ['docs/design/theme-tokens/', 'docs/design/colors/theme-tokens/'],
];

/** Resolves the repository location of a `DOCSITE_OWNED_PATHS` entry. Other extract paths are not mapped. */
export const toRepositoryPath = (extractPath: string): string => {
  const move = DOCSITE_OWNED_PATH_MOVES.find(([from]) => extractPath.startsWith(from));

  return move ? `${move[1]}${extractPath.slice(move[0].length)}` : extractPath;
};

export const isDocsiteOwnedPath = (relativePath: string): boolean =>
  DOCSITE_OWNED_PATHS.has(relativePath) || DOCSITE_GENERATED_INDEX_PATHS.has(relativePath);
