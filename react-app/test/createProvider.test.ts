import { OpenFeature } from '@openfeature/web-sdk';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createProvider } from '../src/createProvider';

describe('createProvider', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('createProvider_shouldPoll5SecondsWithDemoKeyAndApiUrl', async () => {
    // Arrange
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
    const requests: Request[] = [];
    const fetchStub = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      requests.push(new Request(input, init));
      return Promise.resolve(Response.json({ version: 1, flags: {} }));
    });
    const provider = createProvider({ apiUrl: 'http://api.example.test/', fetch: fetchStub, storage: null });

    // Act
    await OpenFeature.setProviderAndWait(provider, { targetingKey: 'user-bob' });
    await vi.advanceTimersByTimeAsync(5_000);

    // Assert
    expect(requests).toHaveLength(2);
    expect(requests[0]?.url).toBe('http://api.example.test/client/v1/evaluate');
    expect(requests[0]?.headers.get('X-Client-Key')).toBe('dev-client-key');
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
    expect(requests[0]).toBe('http://localhost:5080/client/v1/evaluate');
  });
});
