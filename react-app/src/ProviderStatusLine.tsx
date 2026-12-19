import { useOpenFeatureClientStatus } from '@openfeature/react-sdk';
import { ProviderStatus } from '@openfeature/web-sdk';
import type { ReactNode } from 'react';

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
export function ProviderStatusLine(): ReactNode {
  const status = useOpenFeatureClientStatus();
  return <p role="status" className={`provider-status provider-status-${status.toLowerCase()}`}>{describe(status)}</p>;
}
