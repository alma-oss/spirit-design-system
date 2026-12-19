import fs from 'node:fs/promises';
import path from 'node:path';

import {
  DOCSITE_GENERATED_INDEX_PATHS,
  DOCSITE_OWNED_PATHS,
  isDocsiteOwnedPath,
  toRepositoryPath,
} from '../docsiteOwnedPaths';
import type { OwnedPathsFile } from '../ownedPaths';

const repoRoot = path.resolve(__dirname, '../../../..');

describe('toRepositoryPath', () => {
  it.each([
    ['docs/design/color-palette/palette.md', 'docs/design/colors/primitives.md'],
    ['docs/design/theme-tokens/text.md', 'docs/design/colors/theme-tokens/text.md'],
    ['docs/design/global-tokens/spacing/spirit-tokens.md', 'docs/design/global-tokens/spacing/spirit-tokens.md'],
  ])('should map %s to %s', (extractPath, repositoryPath) => {
    expect(toRepositoryPath(extractPath)).toBe(repositoryPath);
  });
});

describe('isDocsiteOwnedPath', () => {
  it('should skip docsite-owned token pages', () => {
    expect(isDocsiteOwnedPath('docs/design/color-palette/palette.md')).toBe(true);
    expect(isDocsiteOwnedPath('docs/design/theme-tokens/text.md')).toBe(true);
    expect(isDocsiteOwnedPath('docs/design/global-tokens/spacing/spirit-tokens.md')).toBe(true);
  });

  it('should skip pages the docsite generates as a folder index', () => {
    expect(isDocsiteOwnedPath('docs/design/global-tokens/border/index.md')).toBe(true);
    expect(isDocsiteOwnedPath('docs/design/global-tokens/breakpoint/index.md')).toBe(true);
  });

  it('should keep extracting the prose pages next to them', () => {
    expect(isDocsiteOwnedPath('docs/design/color-palette/customisation.md')).toBe(false);
    expect(isDocsiteOwnedPath('docs/design/global-tokens/spacing/index.md')).toBe(false);
    expect(isDocsiteOwnedPath('docs/design/theme-tokens/themes/index.md')).toBe(false);
  });

  it('should not list a docsite-owned page in owned-paths.json', async () => {
    const raw = await fs.readFile(path.resolve(__dirname, '../../owned-paths.json'), 'utf8');
    const { paths } = JSON.parse(raw) as OwnedPathsFile;

    expect(paths.filter((ownedPath) => isDocsiteOwnedPath(ownedPath))).toEqual([]);
  });

  it('should point every docsite-owned path at an existing file', async () => {
    await Promise.all(
      [...DOCSITE_OWNED_PATHS].map((ownedPath) => expect(fs.access(path.join(repoRoot, toRepositoryPath(ownedPath)))).resolves.toBe(undefined)),
    );
  });

  it('should keep every generated index path absent so the docsite generates the page', async () => {
    await Promise.all(
      [...DOCSITE_GENERATED_INDEX_PATHS].map((generatedPath) =>
        expect(fs.access(path.join(repoRoot, generatedPath))).rejects.toThrow(),
      ),
    );
  });
});
