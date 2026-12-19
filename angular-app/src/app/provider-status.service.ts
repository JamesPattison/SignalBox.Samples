import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import type { Signal } from '@angular/core';
import { ClientProviderEvents, OpenFeature } from '@openfeature/web-sdk';
import type { ProviderStatus } from '@openfeature/web-sdk';

const StatusEvents = [
  ClientProviderEvents.Ready,
  ClientProviderEvents.Stale,
  ClientProviderEvents.Error,
  ClientProviderEvents.Reconciling,
  ClientProviderEvents.ContextChanged,
  ClientProviderEvents.ConfigurationChanged,
] as const;

/** The OpenFeature client's provider status as a signal (the Angular SDK has no status API). */
@Injectable({ providedIn: 'root' })
export class ProviderStatusService {
  private readonly client = OpenFeature.getClient();
  private readonly current = signal(this.client.providerStatus);
  /** The provider's status, updated on every provider event. */
  readonly status: Signal<ProviderStatus> = this.current.asReadonly();

  constructor() {
    const update = (): void => { this.current.set(this.client.providerStatus); };
    for (const event of StatusEvents) {
      this.client.addHandler(event, update);
    }
    inject(DestroyRef).onDestroy(() => {
      for (const event of StatusEvents) {
        this.client.removeHandler(event, update);
      }
    });
  }
}
