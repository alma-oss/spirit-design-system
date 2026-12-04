const FIGMA_API_URL = 'https://api.figma.com/v1';
const REQUEST_TIMEOUT_MS = 30_000;

const requestJson = async (fetchImplementation: typeof fetch, url: string, token: string): Promise<unknown> => {
  const response = await fetchImplementation(url, {
    headers: { 'X-Figma-Token': token },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Figma API request failed (${response.status} ${response.statusText}): ${url}`);
  }

  return response.json();
};

const firstNonEmptyNote = (...values: unknown[]): string => {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }

  return '';
};

export const extractPublishNotesFromDispatch = (payload: unknown): string => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return '';
  }

  const record = payload as Record<string, unknown>;

  return firstNonEmptyNote(record.description, record.label);
};

export const extractPublishNotesFromVersions = (payload: unknown): string => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return '';
  }

  const { versions } = payload as { versions?: unknown };

  if (!Array.isArray(versions)) {
    return '';
  }

  for (const version of versions) {
    if (!version || typeof version !== 'object' || Array.isArray(version)) {
      continue;
    }

    const record = version as Record<string, unknown>;
    const note = firstNonEmptyNote(record.description, record.label);

    if (note) {
      return note;
    }
  }

  return '';
};

export interface ResolvePublishNotesOptions {
  description?: string;
  fetch?: typeof fetch;
  fileKey?: string;
  logError?: (message: string) => void;
  token?: string;
}

export const resolvePublishNotes = async ({
  description,
  fetch: fetchImplementation = fetch,
  fileKey,
  logError = () => undefined,
  token,
}: ResolvePublishNotesOptions): Promise<string> => {
  const dispatchNotes = extractPublishNotesFromDispatch({ description });

  if (dispatchNotes) {
    return dispatchNotes;
  }

  if (!fileKey?.trim()) {
    logError('Skipping publish notes: no unique Figma file key available.');

    return '';
  }

  if (!token?.trim()) {
    logError('Skipping publish notes: no Figma access token available.');

    return '';
  }

  try {
    const versions = await requestJson(
      fetchImplementation,
      `${FIGMA_API_URL}/files/${encodeURIComponent(fileKey)}/versions`,
      token,
    );

    return extractPublishNotesFromVersions(versions);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    logError(
      `Figma versions API request failed: ${detail}. Grant file_versions:read on FIGMA_ACCESS_TOKEN, or forward the library publish description as repository_dispatch client_payload.description.`,
    );

    return '';
  }
};
