import type { EvaluationContext } from '@openfeature/web-sdk';
import type { DemoUser } from './users';

/** The evaluation context Signalbox evaluates flags for: the user's key plus the attributes rules can use. */
export function toContext(user: DemoUser): EvaluationContext {
  return { targetingKey: user.key, name: user.name, country: user.country, plan: user.plan };
}
