# #0002 [Web] Add the React sample app

Type: Story
Points: 3
Status: Done

## What changes and why

Demo step 1: a React app on `:5174` with a user picker and the picked user's flag values, read through OpenFeature's React SDK and the Signalbox provider, polling every 5 s so admin changes show without a reload (step 2). A status line says when the app is serving cached values (step 6).

## Acceptance criteria

- Given Alice (GB, pro), when the app opens, then it shows her values for `new-checkout`, `banner-text` and `beta-dashboard`.
- Given the picker, when Bob is picked, then the values shown are Bob's.
- Given Chen (a beta tester), when picked, then the beta dashboard card appears.
- Given a flag missing from the response, when the app renders, then that flag shows the default in code.
- Given the provider reports Stale or Error, when the status line renders, then it says the app is showing the last values, or the defaults.
- Given the provider settings, when it is created, then it polls every 5 s with `dev-client-key` against the configured API URL.

## Audit events

None.

## Self-review

- [x] Typecheck and lint pass with zero warnings (`npm run typecheck`, `npm run lint`)
- [x] All tests pass (`npm test`): 8 passed (react-app), root npm run check exit 0
- [x] New behaviour has tests: every acceptance criterion above has at least one
- [x] No secrets or real data; evaluation contexts and keys are never logged
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages are permissive (MIT, BSD, Apache-2.0) and recorded in `THIRD_PARTY_NOTICES`
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Notes: the app renders at once and doesn't await the provider, so a slow or absent API shows the defaults in code (or cached values) instead of a blank page. Context changes go through the SDK's useContextMutator. The status line maps ProviderStatus to plain words; RECONCILING (while switching user) reads as loading. One copy of @openfeature/web-sdk is installed (checked with npm ls).
