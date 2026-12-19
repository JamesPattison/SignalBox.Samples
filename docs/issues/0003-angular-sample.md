# #0003 [Web] Add the Angular sample app

Type: Story
Points: 3
Status: Done

## What changes and why

Demo step 1: an Angular app on `:4200` with a user picker and the picked user's flag values, read through OpenFeature's Angular SDK and the Signalbox provider, polling every 5 s so admin changes show without a reload (step 2). A status line says when the app is serving cached values (step 6).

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
- [x] All tests pass (`npm test`): Angular: 8 specs pass (ng test, Vitest 4 + jsdom); React: 8 pass; npm run check exits 0; ng build OK; live check: app on :4200 reads Alice's values from the local API
- [x] New behaviour has tests: every acceptance criterion above has at least one
- [x] No secrets or real data; evaluation contexts and keys are never logged
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages are permissive (MIT, BSD, Apache-2.0) and recorded in `THIRD_PARTY_NOTICES`
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Each app is now its own npm project (npm 10 crashes resolving one workspace with two Vitest majors). Dev-only audit advisories in @angular/build/cli remain until Angular 22 (needs Node 22.22.3); the shipped bundle audits clean.
