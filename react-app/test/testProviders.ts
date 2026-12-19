import type { EvaluationContext, JsonValue, Provider, ResolutionDetails } from '@openfeature/web-sdk';
import { ErrorCode, OpenFeatureEventEmitter, ProviderEvents, StandardResolutionReasons, TypedInMemoryProvider } from '@openfeature/web-sdk';

/** Demo users who get `new-checkout` at the seeded 25% rollout, as measured against the local API. */
const NewCheckoutUsers = ['user-bob'];

/** Answers like the Demo seed, per user: the rollout, the GB banner (after demo step 4) and the beta segment. */
export function demoFlags(options: { withoutBannerText?: boolean } = {}): Provider {
  const flags = {
    'new-checkout': { variants: { on: true, off: false }, defaultVariant: 'off', disabled: false, contextEvaluator: (context: EvaluationContext) => (NewCheckoutUsers.includes(context.targetingKey ?? '') ? 'on' : 'off') },
    'banner-text': { variants: { default: 'Welcome to Signalbox', uk: 'Welcome, UK visitors' }, defaultVariant: 'default', disabled: false, contextEvaluator: (context: EvaluationContext) => (context['country'] === 'GB' ? 'uk' : 'default') },
    'beta-dashboard': { variants: { on: true, off: false }, defaultVariant: 'off', disabled: false, contextEvaluator: (context: EvaluationContext) => (context.targetingKey === 'user-chen' ? 'on' : 'off') },
  } as const;
  return options.withoutBannerText === true
    ? new TypedInMemoryProvider({ 'new-checkout': flags['new-checkout'], 'beta-dashboard': flags['beta-dashboard'] })
    : new TypedInMemoryProvider(flags);
}

/** A provider the test can push into Stale, or that fails to start, like Signalbox's provider during an outage. */
export class OutageProvider implements Provider {
  /** The provider's name. */
  readonly metadata = { name: 'outage' };
  /** Its events, so a test can emit Stale. */
  readonly events = new OpenFeatureEventEmitter();

  constructor(private readonly failToStart: boolean) {}

  /** Starts, or fails like a provider with nothing cached and no API. */
  initialize(): Promise<void> {
    return this.failToStart ? Promise.reject(new Error('Signalbox: flags unavailable')) : Promise.resolve();
  }

  /** Puts the provider into Stale. */
  goStale(): void {
    this.events.emit(ProviderEvents.Stale);
  }

  resolveBooleanEvaluation(_key: string, value: boolean): ResolutionDetails<boolean> { return this.fallback(value); }
  resolveStringEvaluation(_key: string, value: string): ResolutionDetails<string> { return this.fallback(value); }
  resolveNumberEvaluation(_key: string, value: number): ResolutionDetails<number> { return this.fallback(value); }
  resolveObjectEvaluation<T extends JsonValue>(_key: string, value: T): ResolutionDetails<T> { return this.fallback(value); }

  private fallback<T>(value: T): ResolutionDetails<T> {
    return { value, reason: StandardResolutionReasons.ERROR, errorCode: ErrorCode.GENERAL };
  }
}

/** The demo flags, but every context change fails, like a switch to a user the browser hasn't seen while Signalbox is down. */
export function demoFlagsFailingOnContextChange(): Provider {
  const provider = demoFlags();
  provider.onContextChange = () => Promise.reject(new Error('Signalbox: flags unavailable'));
  return provider;
}
