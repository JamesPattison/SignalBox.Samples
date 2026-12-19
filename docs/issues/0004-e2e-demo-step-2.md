# #0004 [Web] Test demo step 2 end to end

Type: Story
Points: 3
Status: Done

## What changes and why

The brief's optional Playwright test: prove in a real browser that turning `new-checkout` off in the admin UI updates both sample apps within about 5 seconds, with no reload. It drives the installed Chrome, needs the API running, and starts the admin UI and both apps if they aren't already.

## Acceptance criteria

- Given the API is not running, when `npm run e2e` runs, then it fails at once saying the API must be started.
- Given the stack is running and Bob is picked in both apps, when `new-checkout` is switched off in the admin UI, then both apps show "Classic checkout" within 10 s without navigating.
- Given the test ends, pass or fail, then `new-checkout` is on again.

## Audit events

None in this repository (the API audits the two `FlagConfigUpdated` changes).

## Self-review

- [x] Typecheck and lint pass with zero warnings (`npm run typecheck`, `npm run lint`)
- [x] All tests pass (`npm test`): e2e: 1 passed in Chrome against the live API (5.8 s; flag back on afterwards, version 14); with the API stopped it fails in globalSetup with the start-the-API message; npm run check exits 0
- [x] New behaviour has tests: every acceptance criterion above has at least one
- [x] No secrets or real data; evaluation contexts and keys are never logged
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages are permissive (MIT, BSD, Apache-2.0) and recorded in `THIRD_PARTY_NOTICES`
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Navigation is proved by counting main-frame framenavigated events (0 for both apps), which a reload would increment, rather than performance navigation entries, which reset on reload.
