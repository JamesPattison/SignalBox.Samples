/** An invented demo user: who they are, and why they're in the list. */
export interface DemoUser {
  /** The context's targeting key. */
  key: string;
  name: string;
  /** ISO country code, used by the "country is GB" rule in demo step 4. */
  country: string;
  plan: string;
  /** What this user shows in the demo. */
  note: string;
}

/** The demo users. Bucket notes were measured against the Demo seed's `new-checkout` rollout. */
export const DemoUsers: DemoUser[] = [
  { key: 'user-alice', name: 'Alice', country: 'GB', plan: 'pro', note: 'Gets the UK banner once demo step 4 adds the GB rule' },
  { key: 'user-bob', name: 'Bob', country: 'US', plan: 'free', note: 'In the 25% rollout of the new checkout' },
  { key: 'user-chen', name: 'Chen', country: 'DE', plan: 'beta', note: 'In the beta-testers segment' },
  { key: 'user-hana', name: 'Hana', country: 'FR', plan: 'free', note: 'Joins the new checkout when the rollout reaches 50%' },
];
