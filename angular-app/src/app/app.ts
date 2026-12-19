import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FlagPanel } from './flag-panel';
import { ProviderStatusLine } from './provider-status';
import { ProviderStatusService } from './provider-status.service';
import { UserPicker } from './user-picker';

/** The Angular sample: pick a user, see their flag values. */
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UserPicker, ProviderStatusLine, FlagPanel],
  template: `
    <div class="app">
      <header class="app-header">
        <h1>Signalbox Angular sample</h1>
        <app-user-picker />
      </header>
      <app-provider-status />
      <!-- Rebuilt on every status change: the SDK re-reads flags on Ready and context or configuration changes only,
           so after a failed user switch (Error) the panel would keep the previous user's values. -->
      @for (status of [status()]; track status) {
        <app-flag-panel />
      }
    </div>
  `,
})
export class App {
  protected readonly status = inject(ProviderStatusService).status;
}
