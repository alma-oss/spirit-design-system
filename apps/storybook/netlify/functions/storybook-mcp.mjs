import { createStorybookMcpHandler } from '@storybook/mcp';

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type, mcp-session-id',
};

const handlerPromise = createStorybookMcpHandler({
  manifestProvider: async (request, path) => {
    const { origin } = new URL(request.url);
    const manifestUrl = new URL(path, origin);
    const response = await fetch(manifestUrl);

    if (!response.ok) {
      throw new Error(`Failed to fetch manifest at ${manifestUrl.toString()} (${response.status})`);
    }

    return response.text();
  },
});

// The default export makes Netlify run this function as a native ES module.
// `@storybook/mcp` needs it, because it reads `import.meta.url` when it loads.
export default async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { ...CORS_HEADERS, allow: 'POST, OPTIONS' },
    });
  }

  const storybookMcpHandler = await handlerPromise;
  const response = await storybookMcpHandler(request);
  const headers = new Headers(response.headers);

  Object.entries(CORS_HEADERS).forEach(([name, value]) => headers.set(name, value));

  return new Response(response.body, { status: response.status, headers });
};

export const config = {
  path: '/mcp',
};
