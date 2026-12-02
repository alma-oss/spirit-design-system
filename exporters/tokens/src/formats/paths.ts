/**
 * Relative path of a directory in the output, always with a trailing slash.
 *
 * @param root - Root directory of a format, e.g. `scss`
 * @param segments - Directories inside of the root
 */
export const outputPath = (root: string, ...segments: string[]): string => `./${[root, ...segments].join('/')}/`;
