import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ClientProviderEvents, OpenFeature, ProviderStatus } from '@openfeature/web-sdk';

/** The provider's state in words, so a demo audience can see what the app is doing during an outage. */
function describe(status: ProviderStatus): string {
  switch (status) {
    case ProviderStatus.READY:
      return 'Live: flags update every 5 seconds.';
    case ProviderStatus.STALE:
      return 'Signalbox is unreachable: showing the last values this browser saw.';
    case ProviderStatus.ERROR:
    case ProviderStatus.FATAL:
      return 'Flags unavailable: showing the defaults in code.';
    default:
      return 'Loading flags…';
  }
}

const StatusEvents = [
  ClientProviderEvents.Ready,
  ClientProviderEvents.Stale,
  ClientProviderEvents.Error,
  ClientProviderEvents.Reconciling,
  ClientProviderEvents.ContextChanged,
  ClientProviderEvents.ConfigurationChanged,
] as const;

/** A status line for the provider: live, serving cached values, or unavailable. */
@Component({
  selector: 'app-provider-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p role="status" [class]="'provider-status provider-status-' + status().toLowerCase()">{{ text() }}</p>`,
})
export class ProviderStatusLine {
  private readonly client = OpenFeature.getClient();
  protected readonly status = signal(this.client.providerStatus);
  protected readonly text = computed(() => describe(this.status()));

  constructor() {
    const update = (): void => { this.status.set(this.client.providerStatus); };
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
