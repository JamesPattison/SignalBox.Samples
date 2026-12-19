import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ProviderStatus } from '@openfeature/web-sdk';
import { ProviderStatusService } from './provider-status.service';

/** The provider's state in words, so a demo audience can see what the app is doing during an outage. */
function describe(status: ProviderStatus): string {
  switch (status) {
    case ProviderStatus.READY:
      return "Live: changes show as soon as they're saved.";
    case ProviderStatus.STALE:
      return 'Signalbox is unreachable: showing the last values this browser saw.';
    case ProviderStatus.ERROR:
    case ProviderStatus.FATAL:
      return 'Flags unavailable: showing the defaults in code.';
    default:
      return 'Loading flags…';
  }
}

/** A status line for the provider: live, serving cached values, or unavailable. */
@Component({
  selector: 'app-provider-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p role="status" [class]="'provider-status provider-status-' + status().toLowerCase()">{{ text() }}</p>`,
})
export class ProviderStatusLine {
  protected readonly status = inject(ProviderStatusService).status;
  protected readonly text = computed(() => describe(this.status()));
}
