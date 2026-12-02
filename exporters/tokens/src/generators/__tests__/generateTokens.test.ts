import type { TokenCollection } from '../../core/types';
import { sortOutputFiles } from '../__fixtures__/sortOutputFiles';
import { generateTokens } from '../generateTokens';

const collection: TokenCollection = {
  tokens: [],
  themedTokens: [],
  deviceTokens: [],
  groups: [],
  themes: [],
  devices: [],
  metadata: { source: 'test', fetchedAt: new Date(0) },
};

describe('generateTokens', () => {
  it.each([
    [['scss'], ['./scss/']],
    [['ts'], ['./js/']],
    [
      ['scss', 'ts'],
      ['./scss/', './js/'],
    ],
    [undefined, ['./scss/', './js/']],
  ])('should generate the files of the formats %j', (formats, roots) => {
    const files = Array.from(generateTokens(collection, { formats }));
    const usedRoots = [...new Set(files.map(({ path }) => `${path.split('/').slice(0, 2).join('/')}/`))];

    expect(usedRoots.sort()).toStrictEqual([...roots].sort());
  });

  it('should generate the same files as the formats separately', () => {
    const separately = ['scss', 'ts'].flatMap((format) =>
      Array.from(generateTokens(collection, { formats: [format] })),
    );

    expect(sortOutputFiles(generateTokens(collection, { formats: ['scss', 'ts'] }))).toStrictEqual(
      sortOutputFiles(separately),
    );
  });

  it('should throw for an unknown format when the first file is asked for', () => {
    expect(() => generateTokens(collection, { formats: ['scss', 'css'] }).next()).toThrow(
      'Unknown output format "css"',
    );
  });

  it('should generate the files lazily', () => {
    const generator = generateTokens(collection, { formats: ['scss'] });

    expect(generator.next().done).toBe(false);
  });
});
