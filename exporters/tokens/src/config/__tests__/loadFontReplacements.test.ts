import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { loadFontReplacements } from '../loadFontReplacements';

const targetWithReplacements = (replacements: unknown, fileKey = 'file-a') => ({
  fileKey,
  brand: 'Spirit',
  out: 'tokens',
  font: { replacements },
});

describe('loadFontReplacements', () => {
  let temporaryDirectory: string;

  beforeEach(async () => {
    temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-font-config-'));
  });

  afterEach(async () => {
    await rm(temporaryDirectory, { recursive: true, force: true });
  });

  it('should return an empty list when no Spirit config is found', async () => {
    await expect(loadFontReplacements(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual([]);
  });

  it('should return an empty list for an assets-only Spirit config', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ assets: { fileKey: 'file', targets: [] } }));

    await expect(loadFontReplacements(configPath)).resolves.toEqual([]);
  });

  it('should return an empty list when tokens has no targets', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ tokens: {} }));

    await expect(loadFontReplacements(configPath)).resolves.toEqual([]);
  });

  it('should read ordered font replacements from a tokens target', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');
    const replacements = [
      { search: 'Inter', replace: 'General Sans' },
      { search: "'Roboto Mono', sans-serif", replace: "'Roboto Mono', monospace" },
    ];

    await writeFile(configPath, JSON.stringify({ tokens: { targets: [targetWithReplacements(replacements)] } }));

    await expect(loadFontReplacements(configPath)).resolves.toEqual(replacements);
  });

  it('should concatenate replacements from every target that defines them', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [
            targetWithReplacements([{ search: 'Inter', replace: 'General Sans' }], 'file-a'),
            { fileKey: 'file-b', brand: 'Other', out: 'other' },
            targetWithReplacements([{ search: 'Roboto', replace: 'Mono' }], 'file-c'),
          ],
        },
      }),
    );

    await expect(loadFontReplacements(configPath)).resolves.toEqual([
      { search: 'Inter', replace: 'General Sans' },
      { search: 'Roboto', replace: 'Mono' },
    ]);
  });

  it('should read replacements only from the target that matches fileKey', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [
            targetWithReplacements([{ search: 'Inter', replace: 'General Sans' }], 'file-a'),
            targetWithReplacements([{ search: 'Roboto', replace: 'Mono' }], 'file-c'),
          ],
        },
      }),
    );

    await expect(loadFontReplacements(configPath, { fileKey: 'file-c' })).resolves.toEqual([
      { search: 'Roboto', replace: 'Mono' },
    ]);
  });

  it('should return an empty list when fileKey matches no target', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [targetWithReplacements([{ search: 'Inter', replace: 'General Sans' }], 'file-a')],
        },
      }),
    );

    await expect(loadFontReplacements(configPath, { fileKey: 'missing' })).resolves.toEqual([]);
  });

  it.each([
    ['is not an object', 'a string', /tokens\.targets\[1\]" must be an object/],
    ['omits fileKey', { brand: 'Spirit', out: 'tokens' }, /tokens\.targets\[1\]\.fileKey" must be a non-empty string/],
    ['has an empty fileKey', { fileKey: '', brand: 'Spirit', out: 'tokens' }, /tokens\.targets\[1\]\.fileKey/],
  ])('should throw when fileKey is set and a target %s', async (_title, malformedTarget, message) => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [targetWithReplacements([{ search: 'Inter', replace: 'General Sans' }]), malformedTarget],
        },
      }),
    );

    await expect(loadFontReplacements(configPath, { fileKey: 'file-a' })).rejects.toThrow(message);
  });

  it('should read the Spirit config from a repository root like the assets exporter', async () => {
    await writeFile(
      path.join(temporaryDirectory, 'spirit.config.json'),
      JSON.stringify({
        tokens: {
          targets: [targetWithReplacements([{ search: 'Inter', replace: 'General Sans' }])],
        },
      }),
    );

    await expect(loadFontReplacements(undefined, { repositoryRoot: temporaryDirectory })).resolves.toEqual([
      { search: 'Inter', replace: 'General Sans' },
    ]);
  });

  it('should parse a static export default object from spirit.config.ts', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.ts');

    await writeFile(
      configPath,
      `export default {
  tokens: {
    targets: [
      {
        fileKey: 'file-a',
        brand: 'Spirit',
        out: 'tokens',
        font: {
          replacements: [
            { search: 'Inter', replace: 'General Sans' },
          ],
        },
      },
    ],
  },
};
`,
    );

    await expect(loadFontReplacements(configPath)).resolves.toEqual([{ search: 'Inter', replace: 'General Sans' }]);
  });

  it('should throw when tokens.targets is not an array', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ tokens: { targets: {} } }));

    await expect(loadFontReplacements(configPath)).rejects.toThrow(/tokens\.targets" must be an array/);
  });

  it('should throw when a target font.replacements has an invalid shape', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({ tokens: { targets: [targetWithReplacements([{ search: 'Inter' }])] } }),
    );

    await expect(loadFontReplacements(configPath)).rejects.toThrow(/tokens\.targets\[0\]\.font\.replacements/);
  });

  it('should throw when a target font is not an object', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [{ fileKey: 'file-a', brand: 'Spirit', out: 'tokens', font: [] }],
        },
      }),
    );

    await expect(loadFontReplacements(configPath)).rejects.toThrow(/tokens\.targets\[0\]\.font" must be an object/);
  });

  it('should not validate the search pattern when the replacement is empty', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');
    const replacements = [
      { search: '(', replace: '' },
      { search: 'Inter', replace: 'Sans' },
    ];

    await writeFile(configPath, JSON.stringify({ tokens: { targets: [targetWithReplacements(replacements)] } }));

    await expect(loadFontReplacements(configPath)).resolves.toEqual(replacements);
  });

  it('should throw when a search is not a valid regular expression', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(
      configPath,
      JSON.stringify({
        tokens: {
          targets: [
            targetWithReplacements([
              { search: 'Inter', replace: 'Sans' },
              { search: '(', replace: 'x' },
            ]),
          ],
        },
      }),
    );

    await expect(loadFontReplacements(configPath)).rejects.toThrow(
      /targets\[0\]\.font\.replacements\[1\]\.search.*regular expression/,
    );
  });

  it('should throw when tokens is not an object', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, JSON.stringify({ tokens: [] }));

    await expect(loadFontReplacements(configPath)).rejects.toThrow(/"tokens" must be an object/);
  });

  it('should wrap parse errors when reading an invalid config file', async () => {
    const configPath = path.join(temporaryDirectory, 'spirit.config.json');

    await writeFile(configPath, '{');

    await expect(loadFontReplacements(configPath)).rejects.toThrow(/Unable to read Spirit config/);
  });
});
