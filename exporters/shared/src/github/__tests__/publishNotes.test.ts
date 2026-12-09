import { extractPublishNotesFromDispatch, extractPublishNotesFromVersions, resolvePublishNotes } from '../publishNotes';

const FIGMA_API_URL = 'https://api.figma.com/v1';

describe('extractPublishNotesFromDispatch', () => {
  it('should read the library publish description from the repository_dispatch payload', () => {
    expect(extractPublishNotesFromDispatch({ description: 'Update', file_key: 'abc' })).toBe('Update');
  });

  it.each([undefined, null, '', '   ', 1, {}, []])('should ignore missing or invalid payload notes: %p', (payload) => {
    expect(extractPublishNotesFromDispatch(payload)).toBe('');
    expect(extractPublishNotesFromDispatch({ description: payload })).toBe('');
  });
});

describe('extractPublishNotesFromVersions', () => {
  it('should use the first version with a description or label', () => {
    expect(
      extractPublishNotesFromVersions({
        versions: [
          { created_at: '2026-09-08T07:58:00Z', description: '', label: null },
          { created_at: '2026-09-08T07:57:00Z', description: 'Update', label: 'Autosave' },
        ],
      }),
    ).toBe('Update');
  });

  it('should fall back to the version label when description is empty', () => {
    expect(extractPublishNotesFromVersions({ versions: [{ description: ' ', label: 'Update' }] })).toBe('Update');
  });

  it('should return nothing when the versions payload is missing or empty', () => {
    expect(extractPublishNotesFromVersions({ versions: [] })).toBe('');
    expect(extractPublishNotesFromVersions({ err: 'Invalid token' })).toBe('');
  });

  it.each([undefined, null, '', '   ', 1, {}, []])(
    'should ignore missing or invalid versions payloads: %p',
    (payload) => {
      expect(extractPublishNotesFromVersions(payload)).toBe('');
    },
  );

  it('should skip version entries that are not objects', () => {
    expect(
      extractPublishNotesFromVersions({
        versions: [null, 'skip', [], { description: 'Update' }],
      }),
    ).toBe('Update');
  });
});

describe('resolvePublishNotes', () => {
  it('should prefer the dispatch description over the Figma versions API', async () => {
    const fetchImplementation = jest.fn() as unknown as typeof fetch;

    await expect(
      resolvePublishNotes({
        description: 'From dispatch',
        fetch: fetchImplementation,
        fileKey: 'figma-file',
        token: 'token',
      }),
    ).resolves.toBe('From dispatch');
    expect(fetchImplementation).not.toHaveBeenCalled();
  });

  it('should log why publish notes cannot be resolved without a file key or token', async () => {
    const errors: string[] = [];
    const logError = (message: string) => errors.push(message);

    await expect(resolvePublishNotes({ description: ' ', fileKey: 'figma-file', logError })).resolves.toBe('');
    await expect(resolvePublishNotes({ logError, token: 'token' })).resolves.toBe('');
    expect(errors).toEqual([
      'Skipping publish notes: no Figma access token available.',
      'Skipping publish notes: no unique Figma file key available.',
    ]);
  });

  it('should read notes from the Figma versions API', async () => {
    const fetchImplementation = jest.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe(`${FIGMA_API_URL}/files/figma-file/versions`);

      return new Response(JSON.stringify({ versions: [{ description: 'Published icons' }] }), { status: 200 });
    }) as unknown as typeof fetch;

    await expect(
      resolvePublishNotes({
        fetch: fetchImplementation,
        fileKey: 'figma-file',
        token: 'token',
      }),
    ).resolves.toBe('Published icons');
  });

  it('should log a warning when the versions API fails', async () => {
    const errors: string[] = [];

    await expect(
      resolvePublishNotes({
        fetch: jest.fn(
          async () => new Response('', { status: 403, statusText: 'Forbidden' }),
        ) as unknown as typeof fetch,
        fileKey: 'figma-file',
        logError: (message) => errors.push(message),
        token: 'token',
      }),
    ).resolves.toBe('');
    expect(errors.join('\n')).toContain('Figma versions API request failed');
    expect(errors.join('\n')).toContain('file_versions:read');
  });

  it('should swallow versions API failures when no logger is provided', async () => {
    await expect(
      resolvePublishNotes({
        fetch: jest.fn(async () => {
          // eslint-disable-next-line no-throw-literal -- cover non-Error skip logging
          throw 'boom';
        }) as unknown as typeof fetch,
        fileKey: 'figma-file',
        token: 'token',
      }),
    ).resolves.toBe('');
  });
});
