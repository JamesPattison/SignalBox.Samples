import { SignalboxWebProvider } from '@pattisoft/signalbox-web-provider';
import type { SignalboxProviderOptions } from '@pattisoft/signalbox-web-provider';

/** Where the app's flags come from. The only file in the app that names Signalbox. */
export interface ProviderSettings {
  /** The Signalbox API; the local API when blank. */
  apiUrl?: string | undefined;
  /** For tests: the fetch and storage the provider uses. */
  fetch?: typeof fetch;
  storage?: Storage | null;
}

/**
 * The demo's provider: the Development environment's client key (public by design; the API accepts it only from
 * this app's origin), streaming so admin changes show as soon as they're saved, polling every 30 seconds as the
 * fallback, and usage reports every 10 seconds so the admin shows reads within a minute.
 */
export function createProvider(settings: ProviderSettings): SignalboxWebProvider {
  const options: SignalboxProviderOptions = {
    baseUrl: settings.apiUrl !== undefined && settings.apiUrl.trim() !== '' ? settings.apiUrl.trim().replace(/\/+$/, '') : 'http://localhost:5080',
    clientKey: 'dev-client-key',
    streaming: true,
    pollIntervalMs: 30_000,
    usageIntervalMs: 10_000,
    cacheNamespace: 'signalbox-angular',
    ...(settings.fetch === undefined ? {} : { fetch: settings.fetch }),
    ...(settings.storage === undefined ? {} : { storage: settings.storage }),
  };
  return new SignalboxWebProvider(options);
}
