import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FeatureFlagService } from '@openfeature/angular-sdk';
import { map } from 'rxjs';

/** What the picked user sees, driven by the three Demo flags. Each flag has a default in code for when it can't be read. */
@Component({
  selector: 'app-flag-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="flag-panel">
      <p class="banner">{{ bannerText() }}</p>
      <section [class]="newCheckout() ? 'card card-new' : 'card'">
        <h2>{{ newCheckout() ? 'New checkout' : 'Classic checkout' }}</h2>
        <p>{{ newCheckout() ? 'The redesigned one-page checkout.' : 'The familiar three-step checkout.' }}</p>
      </section>
      @if (betaDashboard()) {
        <section class="card card-beta">
          <h2>Beta dashboard</h2>
          <p>Only beta testers see this.</p>
        </section>
      }
      <section aria-label="Flag values">
        <dl class="flag-values">
          <dt>new-checkout</dt><dd>{{ newCheckout() }}</dd>
          <dt>banner-text</dt><dd>{{ bannerJson() }}</dd>
          <dt>beta-dashboard</dt><dd>{{ betaDashboard() }}</dd>
        </dl>
      </section>
    </main>
  `,
})
export class FlagPanel {
  private readonly flags = inject(FeatureFlagService);
  protected readonly newCheckout = toSignal(this.flags.getBooleanDetails('new-checkout', false).pipe(map((d) => d.value)), { initialValue: false });
  protected readonly bannerText = toSignal(this.flags.getStringDetails('banner-text', 'Welcome').pipe(map((d) => d.value)), { initialValue: 'Welcome' });
  protected readonly betaDashboard = toSignal(this.flags.getBooleanDetails('beta-dashboard', false).pipe(map((d) => d.value)), { initialValue: false });
  protected readonly bannerJson = computed(() => JSON.stringify(this.bannerText()));
}
