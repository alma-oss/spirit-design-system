type NamedFile = { fileName: string };

/**
 * The content of a barrel file: one statement per file, sorted. The file name is turned into the name a statement
 * refers to: without the SCSS partial prefix `_` and without the extension.
 *
 * @param files
 * @param extension - Extension of the files of a format, without the dot
 * @param statement - A statement of a format for a name, e.g. `@forward 'name';`
 */
export const generateBarrelContent = (
  files: NamedFile[],
  extension: string,
  statement: (baseName: string) => string,
): string =>
  `${files
    .map(({ fileName }) => statement(fileName.replace(/^_/, '').replace(new RegExp(`\\.${extension}$`), '')))
    .sort()
    .join('\n')}\n`;
