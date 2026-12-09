import { ConfigError } from './errors';

const FIGMA_WEBHOOKS_URL = 'https://api.figma.com/v2/webhooks';
const REQUEST_TIMEOUT_MS = 30_000;
const LIBRARY_PUBLISH_EVENT = 'LIBRARY_PUBLISH';

export interface EnsureWebhooksOptions {
  /** Webhook endpoint, the Make webhook URL. */
  endpoint: string;
  dryRun?: boolean;
  fetch?: typeof fetch;
  fileKeys: string[];
  /** Messages never contain file keys, endpoints, or passcodes, because workflow logs are public. */
  log?: (message: string) => void;
  /** Sent with every event so the receiver can verify it. */
  passcode: string;
  /** Figma token with the `webhooks:read` and `webhooks:write` scopes and access to every file. */
  token: string;
}

export interface EnsureWebhooksResult {
  created: number;
  existing: number;
  reactivated: number;
}

interface FigmaWebhook {
  endpoint?: unknown;
  event_type?: unknown;
  id?: unknown;
  status?: unknown;
}

const request = async (
  fetchImplementation: typeof fetch,
  url: string,
  token: string,
  init: RequestInit,
  operation: string,
): Promise<unknown> => {
  const response = await fetchImplementation(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', 'X-Figma-Token': token },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new ConfigError(`Unable to ${operation} (${response.status}).`);
  }

  return response.json();
};

/**
 * Creates the missing library publish webhook of each Figma file. A file that already has an active library publish
 * webhook for the endpoint is left alone. A matching paused webhook is reactivated. Webhooks are never deleted.
 *
 * @param options - Files, endpoint, credentials, and an optional dry run.
 * @param options.endpoint
 * @param options.dryRun
 * @param options.fetch
 * @param options.fileKeys
 * @param options.log
 * @param options.passcode
 * @param options.token
 */
export const ensureLibraryPublishWebhooks = async ({
  endpoint,
  dryRun = false,
  fetch: fetchImplementation = fetch,
  fileKeys,
  log = () => undefined,
  passcode,
  token,
}: EnsureWebhooksOptions): Promise<EnsureWebhooksResult> => {
  if (!endpoint.trim() || !passcode.trim() || !token.trim()) {
    throw new ConfigError('FIGMA_ACCESS_TOKEN, FIGMA_WEBHOOK_ENDPOINT and FIGMA_WEBHOOK_PASSCODE are required.');
  }

  const uniqueKeys = [...new Set(fileKeys)].sort();
  const result: EnsureWebhooksResult = { created: 0, existing: 0, reactivated: 0 };

  for (const [index, fileKey] of uniqueKeys.entries()) {
    const label = `file ${index + 1} of ${uniqueKeys.length}`;
    const listUrl = new URL(FIGMA_WEBHOOKS_URL);

    listUrl.searchParams.set('context', 'file');
    listUrl.searchParams.set('context_id', fileKey);

    const payload = (await request(
      fetchImplementation,
      listUrl.toString(),
      token,
      {},
      `list webhooks of ${label}`,
    )) as {
      webhooks?: FigmaWebhook[];
    };
    const matchingWebhook = (payload.webhooks ?? []).find(
      (webhook) => webhook.event_type === LIBRARY_PUBLISH_EVENT && webhook.endpoint === endpoint,
    );

    if (matchingWebhook?.status === 'ACTIVE') {
      result.existing += 1;
      log(`Webhook of ${label} already exists.`);
    } else if (matchingWebhook?.status === 'PAUSED') {
      if (typeof matchingWebhook.id !== 'string' || !matchingWebhook.id.trim()) {
        throw new ConfigError(`Figma returned an invalid paused webhook for ${label}.`);
      }

      result.reactivated += 1;

      if (dryRun) {
        log(`Dry run: would reactivate the webhook of ${label}.`);
      } else {
        await request(
          fetchImplementation,
          `${FIGMA_WEBHOOKS_URL}/${encodeURIComponent(matchingWebhook.id)}`,
          token,
          {
            body: JSON.stringify({ status: 'ACTIVE' }),
            method: 'PUT',
          },
          `reactivate the webhook of ${label}`,
        );
        log(`Reactivated the webhook of ${label}.`);
      }
    } else if (matchingWebhook) {
      throw new ConfigError(`Figma returned an invalid webhook status for ${label}.`);
    } else if (dryRun) {
      result.created += 1;
      log(`Dry run: would create the webhook of ${label}.`);
    } else {
      await request(
        fetchImplementation,
        FIGMA_WEBHOOKS_URL,
        token,
        {
          body: JSON.stringify({
            context: 'file',
            context_id: fileKey,
            description: 'Spirit library publish',
            endpoint,
            event_type: LIBRARY_PUBLISH_EVENT,
            passcode,
            status: 'ACTIVE',
          }),
          method: 'POST',
        },
        `create the webhook of ${label}`,
      );
      result.created += 1;
      log(`Created the webhook of ${label}.`);
    }
  }

  log(
    `${dryRun ? 'Would create' : 'Created'} ${result.created}, ${
      dryRun ? 'would reactivate' : 'reactivated'
    } ${result.reactivated}, kept ${result.existing} webhook(s).`,
  );

  return result;
};
