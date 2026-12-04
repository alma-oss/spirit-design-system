import { ensureLibraryPublishWebhooks } from '../webhooks';

const ENDPOINT = 'https://hook.example.com/abc';
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const options = (fetchMock: jest.Mock, extra = {}) => ({
  endpoint: ENDPOINT,
  fetch: fetchMock as unknown as typeof fetch,
  fileKeys: ['b-file', 'a-file', 'a-file'],
  passcode: 'secret',
  token: 'figma-token',
  ...extra,
});

describe('ensureLibraryPublishWebhooks', () => {
  it('should create the missing webhooks and keep existing ones', async () => {
    const messages: string[] = [];
    const fetchMock = jest.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);

      if (init?.method === 'POST') {
        return json({});
      }

      return url.includes('context_id=a-file')
        ? json({ webhooks: [{ event_type: 'LIBRARY_PUBLISH', endpoint: ENDPOINT }] })
        : json({ webhooks: [{ event_type: 'FILE_UPDATE', endpoint: ENDPOINT }] });
    });

    const result = await ensureLibraryPublishWebhooks(
      options(fetchMock, { log: (message: string) => messages.push(message) }),
    );

    expect(result).toEqual({ created: 1, existing: 1 });
    expect(fetchMock).toHaveBeenCalledTimes(3);

    const [, postInit] = fetchMock.mock.calls[2];

    expect(JSON.parse(postInit?.body as string)).toEqual({
      context: 'file',
      context_id: 'b-file',
      description: 'Spirit library publish',
      endpoint: ENDPOINT,
      event_type: 'LIBRARY_PUBLISH',
      passcode: 'secret',
      status: 'ACTIVE',
    });
    expect(postInit?.headers).toEqual({ 'Content-Type': 'application/json', 'X-Figma-Token': 'figma-token' });
    expect(messages).toEqual([
      'Webhook of file 1 of 2 already exists.',
      'Created the webhook of file 2 of 2.',
      'Created 1, kept 1 webhook(s).',
    ]);
    expect(messages.join('\n')).not.toMatch(/a-file|b-file|hook\.example|secret/);
  });

  it('should not create anything in a dry run', async () => {
    const messages: string[] = [];
    const fetchMock = jest.fn(async () => json({}));

    const result = await ensureLibraryPublishWebhooks(
      options(fetchMock, { dryRun: true, fileKeys: ['a-file'], log: (message: string) => messages.push(message) }),
    );

    expect(result).toEqual({ created: 1, existing: 0 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(messages).toEqual([
      'Dry run: would create the webhook of file 1 of 1.',
      'Would create 1, kept 0 webhook(s).',
    ]);
  });

  it('should work without a logger and with a missing webhook list', async () => {
    const fetchMock = jest.fn(async () => json({}));

    await expect(
      ensureLibraryPublishWebhooks(options(fetchMock, { fileKeys: ['a-file'], dryRun: true })),
    ).resolves.toEqual({
      created: 1,
      existing: 0,
    });
  });

  it('should require the credentials', async () => {
    await expect(ensureLibraryPublishWebhooks(options(jest.fn(), { passcode: ' ' }))).rejects.toThrow(
      'FIGMA_ACCESS_TOKEN, FIGMA_WEBHOOK_ENDPOINT and FIGMA_WEBHOOK_PASSCODE are required.',
    );
  });

  it.each([
    ['list', jest.fn(async () => json({}, 403)), 'Unable to list webhooks of file 1 of 1 (403).'],
    [
      'create',
      jest.fn(async (_url: RequestInfo | URL, init?: RequestInit) =>
        init?.method === 'POST' ? json({}, 400) : json({}),
      ),
      'Unable to create the webhook of file 1 of 1 (400).',
    ],
  ])('reports a failed %s request without leaking the file key', async (_name, fetchMock, message) => {
    await expect(ensureLibraryPublishWebhooks(options(fetchMock, { fileKeys: ['a-file'] }))).rejects.toThrow(message);
  });

  it('should use the global fetch by default', async () => {
    const original = global.fetch;

    global.fetch = jest.fn(async () =>
      json({ webhooks: [{ event_type: 'LIBRARY_PUBLISH', endpoint: ENDPOINT }] }),
    ) as never;

    try {
      await expect(
        ensureLibraryPublishWebhooks({ endpoint: ENDPOINT, fileKeys: ['a-file'], passcode: 'p', token: 't' }),
      ).resolves.toEqual({ created: 0, existing: 1 });
    } finally {
      global.fetch = original;
    }
  });
});
