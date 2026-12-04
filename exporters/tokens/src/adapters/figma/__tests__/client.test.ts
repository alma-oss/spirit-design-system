import { chunk, figmaFileUrl, requestJson } from '../client';
import { FIGMA_API_URL } from '../constants';
import { FigmaApiError } from '../FigmaApiError';

describe('client', () => {
  it('should chunk items by size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('should build the Figma file URL', () => {
    expect(figmaFileUrl('FILE', '/variables/local')).toBe(`${FIGMA_API_URL}/files/FILE/variables/local`);
  });

  it('should throw when the response body includes a string err', async () => {
    const fetchMock = jest.fn(async () => ({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => ({ err: 'rate limited' }),
    }));

    await expect(requestJson(fetchMock as unknown as typeof fetch, 'https://example.test', 'token')).rejects.toThrow(
      /rate limited/,
    );
    await expect(requestJson(fetchMock as unknown as typeof fetch, 'https://example.test', 'token')).rejects.toThrow(
      FigmaApiError,
    );
  });

  it('should throw with the message when err is a boolean', async () => {
    const fetchMock = jest.fn(async () => ({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => ({ err: true, message: 'forbidden' }),
    }));

    await expect(requestJson(fetchMock as unknown as typeof fetch, 'https://example.test', 'token')).rejects.toThrow(
      /forbidden/,
    );
  });
});
