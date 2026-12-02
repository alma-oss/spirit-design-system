import { FigmaAdapter } from '../../adapters/figma/FigmaAdapter';
import { createFigmaFetch } from '../../adapters/figma/__fixtures__/figma';
import { sortOutputFiles } from '../__fixtures__/sortOutputFiles';
import { generateOutputFilesByThemes } from '../generateTokens';

/**
 * Golden test of the whole generated output (every file of both syntaxes) for a realistic collection. It guards the
 * refactoring of the generation pipeline: the output must stay byte-identical.
 */
describe('generated output', () => {
  const fetchCollection = () =>
    new FigmaAdapter({ token: 'token', fetch: createFigmaFetch() as unknown as typeof fetch }).fetchTokens({
      source: { fileKey: 'FILE' },
    });

  it('should match the snapshot of all generated files', async () => {
    const files = sortOutputFiles(generateOutputFilesByThemes(await fetchCollection()));

    expect(files).toMatchSnapshot();
  });

  it('should match the snapshot of all generated files with font replacements', async () => {
    const files = sortOutputFiles(
      generateOutputFilesByThemes(await fetchCollection(), {
        fontReplacements: [{ search: 'Inter', replace: 'Replaced Sans' }],
      }),
    );

    expect(files).toMatchSnapshot();
  });
});
