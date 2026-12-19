import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FlagPanel } from './flag-panel';
import { ProviderStatusLine } from './provider-status';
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
      <app-flag-panel />
    </div>
  `,
})
export class App {}
