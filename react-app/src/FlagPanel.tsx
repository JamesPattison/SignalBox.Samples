import { useBooleanFlagValue, useStringFlagValue } from '@openfeature/react-sdk';
import type { ReactNode } from 'react';

/** What the picked user sees, driven by the three Demo flags. Each flag has a default in code for when it can't be read. */
export function FlagPanel(): ReactNode {
  const newCheckout = useBooleanFlagValue('new-checkout', false);
  const bannerText = useStringFlagValue('banner-text', 'Welcome');
  const betaDashboard = useBooleanFlagValue('beta-dashboard', false);
  return (
    <main className="flag-panel">
      <p className="banner">{bannerText}</p>
      <section className={newCheckout ? 'card card-new' : 'card'}>
        <h2>{newCheckout ? 'New checkout' : 'Classic checkout'}</h2>
        <p>{newCheckout ? 'The redesigned one-page checkout.' : 'The familiar three-step checkout.'}</p>
      </section>
      {betaDashboard && (
        <section className="card card-beta">
          <h2>Beta dashboard</h2>
          <p>Only beta testers see this.</p>
        </section>
      )}
      <section aria-label="Flag values">
        <dl className="flag-values">
          <dt>new-checkout</dt><dd>{String(newCheckout)}</dd>
          <dt>banner-text</dt><dd>{JSON.stringify(bannerText)}</dd>
          <dt>beta-dashboard</dt><dd>{String(betaDashboard)}</dd>
        </dl>
      </section>
    </main>
  );
}
