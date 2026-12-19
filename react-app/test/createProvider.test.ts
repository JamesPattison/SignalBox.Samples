import { OpenFeature } from '@openfeature/web-sdk';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createProvider } from '../src/createProvider';

describe('createProvider', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('createProvider_shouldStreamAndPoll30SecondsWithDemoKeyAndApiUrl', async () => {
    // Arrange
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    const requests: Request[] = [];
    const fetchStub = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const request = new Request(input, init);
      requests.push(request);
      return Promise.resolve(request.url.endsWith('/stream')
        ? new Response(new ReadableStream<Uint8Array>(), { headers: { 'Content-Type': 'text/event-stream' } })
        : Response.json({ version: 1, flags: {} }));
    });
    const provider = createProvider({ apiUrl: 'http://api.example.test/', fetch: fetchStub, storage: null });
    const evaluates = (): Request[] => requests.filter((r) => r.url === 'http://api.example.test/client/v1/evaluate');
    const streams = (): Request[] => requests.filter((r) => r.url === 'http://api.example.test/client/v1/stream');

    // Act
    await OpenFeature.setProviderAndWait(provider, { targetingKey: 'user-bob' });
    await vi.advanceTimersByTimeAsync(5_000);
    const evaluatesAt5s = evaluates().length;
    await vi.advanceTimersByTimeAsync(25_000);

    // Assert
    expect(evaluatesAt5s).toBe(1);
    expect(evaluates()).toHaveLength(2);
    expect(evaluates()[0]?.headers.get('X-Client-Key')).toBe('dev-client-key');
    expect(streams()).toHaveLength(1);
    expect(streams()[0]?.headers.get('X-Client-Key')).toBe('dev-client-key');
    await OpenFeature.clearProviders();
  });

  it('createProvider_withNoApiUrl_shouldUseLocalApi', async () => {
    // Arrange
    const requests: string[] = [];
    const fetchStub = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      requests.push(new Request(input, init).url);
      return Promise.resolve(Response.json({ version: 1, flags: {} }));
    });

    // Act
    await OpenFeature.setProviderAndWait(createProvider({ fetch: fetchStub, storage: null }), { targetingKey: 'user-bob' });

    // Assert
    expect(requests).toContain('http://localhost:5080/client/v1/evaluate');
    await OpenFeature.clearProviders();
  });
});
