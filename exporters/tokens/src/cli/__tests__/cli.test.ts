import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import type { TokenCollection } from '../../core/types';
import { runTokensCli } from '..';

jest.mock('../../generators/fileGenerator', () => {
  const actual = jest.requireActual('../../generators/fileGenerator');

  return { ...actual, generateOutputFilesByThemes: jest.fn(actual.generateOutputFilesByThemes) };
});

const collection = {
  tokens: [],
  themedTokens: [],
  deviceTokens: [],
  groups: [],
  themes: [],
  devices: [],
  metadata: {},
} as unknown as TokenCollection;

const config = {
  tokens: {
    targets: [
      {
        fileKey: 'file-a',
        brand: 'Spirit',
        out: 'tokens/spirit',
        font: { replacements: [{ search: 'Inter', replace: 'General Sans' }] },
      },
      { fileKey: 'file-b', brand: 'Other', out: 'tokens/other' },
    ],
  },
};

describe('runTokensCli', () => {
  let root: string;
  let messages: string[];
  const fetchTokens = jest.fn().mockResolvedValue(collection);
  const createFetchTokens = jest.fn().mockReturnValue(fetchTokens);

  const run = (argv: string[], extra = {}) =>
    runTokensCli(argv, {
      createFetchTokens,
      log: (message) => messages.push(message),
      fetch: jest.fn().mockResolvedValue(new Response(JSON.stringify({ versions: [] }))),
      token: 'figma-token',
      ...extra,
    });

  beforeEach(async () => {
    root = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-cli-'));
    messages = [];
    fetchTokens.mockClear();
    createFetchTokens.mockClear();
    jest.requireMock('../../generators/fileGenerator').generateOutputFilesByThemes.mockClear();
    await writeFile(path.join(root, 'spirit.config.json'), JSON.stringify(config));
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('should sync every configured source', async () => {
    await run(['sync', '--repository-root', root]);

    expect(fetchTokens.mock.calls).toEqual([[{ fileKey: 'file-a' }], [{ fileKey: 'file-b' }]]);
    expect(createFetchTokens).toHaveBeenCalledWith('figma-token', expect.any(Function));
    expect(messages[0]).toMatch(/^Spirit: generated \d+ token files in tokens\/spirit \(\d+ changed\)$/);
    await expect(readFile(path.join(root, 'tokens/other/scss/@tokens.scss'), 'utf8')).resolves.toBeDefined();
  });

  it('should apply font replacements only to the target that defines them', async () => {
    const { generateOutputFilesByThemes } = jest.requireMock('../../generators/fileGenerator');

    await run(['sync', '--repository-root', root]);

    expect(generateOutputFilesByThemes.mock.calls.map(([, options]: [unknown, unknown]) => options)).toEqual([
      { fontReplacements: [{ search: 'Inter', replace: 'General Sans' }] },
      { fontReplacements: undefined },
    ]);
  });

  it('should sync only the selected source and write the publish notes and the pull request body', async () => {
    const notesPath = path.join(root, 'out/notes.txt');
    const bodyPath = path.join(root, 'out/body.md');
    const original = process.env.DISPATCH_DESCRIPTION;

    process.env.DISPATCH_DESCRIPTION = 'Added radius tokens';

    try {
      await run([
        'sync',
        `--repository-root=${root}`,
        '--file-key',
        'file-b',
        '--brand',
        'Other',
        '--out',
        'tokens/other',
        '--publish-notes-path',
        notesPath,
        '--body-path',
        bodyPath,
      ]);
    } finally {
      if (original === undefined) {
        delete process.env.DISPATCH_DESCRIPTION;
      } else {
        process.env.DISPATCH_DESCRIPTION = original;
      }
    }

    expect(fetchTokens).toHaveBeenCalledTimes(1);
    expect(fetchTokens).toHaveBeenCalledWith({ fileKey: 'file-b' });
    await expect(readFile(notesPath, 'utf8')).resolves.toBe('Added radius tokens');

    const body = await readFile(bodyPath, 'utf8');

    expect(body).toContain('synchronize Other design tokens');
    expect(body).toContain('## Changed Token Files');
    expect(body).toContain('`tokens/other/scss/@tokens.scss` (added)');
    expect(body).toContain('## Figma Publish Notes\n\nAdded radius tokens');
  });

  it('should select a target by file key when the brand is shared', async () => {
    await writeFile(
      path.join(root, 'spirit.config.json'),
      JSON.stringify({
        tokens: {
          targets: [
            { fileKey: 'file-a', brand: 'Spirit', out: 'tokens/a' },
            { fileKey: 'file-b', brand: 'Spirit', out: 'tokens/b' },
          ],
        },
      }),
    );

    await run(['sync', `--repository-root=${root}`, '--file-key=file-b', '--brand=Spirit', '--out=tokens/b']);

    expect(fetchTokens).toHaveBeenCalledTimes(1);
    expect(fetchTokens).toHaveBeenCalledWith({ fileKey: 'file-b' });
  });

  it('should use injected writers and report warnings', async () => {
    const written: Record<string, string> = {};

    createFetchTokens.mockImplementationOnce((_token, onWarning) => async () => {
      onWarning('Skipping unused paint style');

      return collection;
    });
    await run(
      [
        'sync',
        '--repository-root',
        root,
        '--file-key=file-a',
        '--brand=Spirit',
        '--out=tokens/spirit',
        '--publish-notes-path',
        'notes.txt',
      ],
      {
        writeFile: async (file: string, contents: string) => {
          written[file] = contents;
        },
      },
    );

    expect(written['notes.txt']).toBe('');
    expect(messages).toContain('warning: Skipping unused paint style');
  });

  it('should reject shared metadata files when synchronizing multiple targets', async () => {
    await expect(run(['sync', '--repository-root', root, '--body-path', 'body.md'])).rejects.toThrow(
      '--publish-notes-path and --body-path require selecting one target with --file-key, --brand and --out.',
    );
    expect(fetchTokens).not.toHaveBeenCalled();
  });

  it('should report an empty source list', async () => {
    await writeFile(path.join(root, 'spirit.config.json'), JSON.stringify({ tokens: {} }));
    await run(['sync', '--repository-root', root]);

    expect(messages).toEqual(['No token targets to sync.']);
    expect(createFetchTokens).toHaveBeenCalledTimes(1);
  });

  it('should read the Figma token from the environment by default', async () => {
    const original = process.env.FIGMA_ACCESS_TOKEN;

    process.env.FIGMA_ACCESS_TOKEN = 'env-token';

    try {
      await run(['sync', '--repository-root', root], { token: undefined });
    } finally {
      if (original === undefined) {
        delete process.env.FIGMA_ACCESS_TOKEN;
      } else {
        process.env.FIGMA_ACCESS_TOKEN = original;
      }
    }

    expect(createFetchTokens).toHaveBeenCalledWith('env-token', expect.any(Function));
  });

  it.each([
    [['sync'], '--repository-root is required.'],
    [['sync', '--repository-root'], '--repository-root requires a value.'],
    [['sync', '--repository-root', '.', '--brand', 'Spirit'], '--file-key, --brand and --out must be used together.'],
    [
      ['sync', '--repository-root', '.', '--file-key', 'missing', '--brand', 'Nope', '--out', 'x'],
      'Unable to find a token target for fileKey=missing brand=Nope out=x.',
    ],
  ])('should reject %j', async (argv, message) => {
    const resolved = argv.map((argument) => (argument === '.' ? root : argument));

    await expect(run(resolved)).rejects.toThrow(message);
  });

  it.each([
    [['sync', '--repository-root', '{root}', '--target', 'tokens/other'], 'Unknown option "target" for sync.'],
    [['sync', '--repository-root', '{root}', '--fileKey-typo', 'file-b'], 'Unknown option "fileKey-typo" for sync.'],
    [['sync', 'tokens/other', '--repository-root', '{root}'], 'Unexpected argument "tokens/other" for sync.'],
  ])('should reject %j without fetching or writing anything', async (argv, message) => {
    const resolved = argv.map((argument) => (argument === '{root}' ? root : argument));

    await expect(run(resolved)).rejects.toThrow(message);
    expect(fetchTokens).not.toHaveBeenCalled();
    await expect(readFile(path.join(root, 'tokens/spirit/scss/@tokens.scss'), 'utf8')).rejects.toThrow();
    await expect(readFile(path.join(root, 'tokens/other/scss/@tokens.scss'), 'utf8')).rejects.toThrow();
  });

  it('should deliver through the shared delivery', async () => {
    const deliver = jest.fn().mockResolvedValue({ changed: true });

    await run(
      [
        'deliver',
        '--app-slug=app',
        '--base=main',
        '--body-path=body.md',
        '--branch=chore/sync',
        '--commit-message=chore: sync',
        '--out=tokens',
        '--owner=org',
        '--repo=repo',
        `--repository-root=${root}`,
        '--title=Sync',
      ],
      { deliver, githubToken: 'gh-token' },
    );

    expect(deliver).toHaveBeenCalledWith(expect.objectContaining({ branch: 'chore/sync', token: 'gh-token' }));
    expect(messages).toEqual(['Token changes delivered.']);
  });

  it('should report the pull request number after delivery', async () => {
    const deliver = jest.fn().mockResolvedValue({ changed: true, pullRequestNumber: 9 });

    await run(
      [
        'deliver',
        '--app-slug=app',
        '--base=main',
        '--body-path=body.md',
        '--branch=chore/sync',
        '--commit-message=chore: sync',
        '--out=tokens',
        '--owner=org',
        '--repo=repo',
        `--repository-root=${root}`,
        '--title=Sync',
      ],
      { deliver, githubToken: 'gh-token' },
    );

    expect(messages).toEqual(['Token changes delivered (pull request #9).']);
  });

  it('should print help without running a command', async () => {
    await run(['--help']);

    expect(messages.join('\n')).toContain('sync');
  });

  it('should create the Figma adapter by default', async () => {
    await expect(
      runTokensCli(['sync', '--repository-root', root], {
        log: (message) => messages.push(message),
        token: 'figma-token',
        fetch: jest.fn(),
      }),
    ).rejects.toThrow();
  });
});
