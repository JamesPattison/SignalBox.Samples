# #0006 [Web] Use streaming in both sample apps

Type: Story
Points: 2
Status: Done

## What changes and why

Stage 6 (`../Api/docs/superpowers/specs/2026-12-19-signalbox-streaming-design.md`): demo step 2 should show an admin change in the apps the moment it's saved. Both apps move to provider v0.2.0 with `streaming: true` and poll every 30 s as the fallback.

## Acceptance criteria

- Given either app starts, when the provider is created, then it opens `GET /client/v1/stream` with `X-Client-Key: dev-client-key` and polls every 30 s (not 5 s).
- Given the provider is Ready, when the status line shows, then it reads "Live: changes show as soon as they're saved."
- Given Bob is open in both apps, when new-checkout is switched off in the admin UI, then both apps show the classic checkout within 3 s without reloading.

## Audit events

None.

## Self-review

- [x] Typecheck and lint pass with zero warnings in both apps and the e2e project
- [x] All tests pass (`npm run check`): React 9/9, Angular 9/9
- [x] New behaviour has tests: `createProvider_shouldStreamAndPoll30SecondsWithDemoKeyAndApiUrl` in both apps, the Ready text in both Alice tests, and the e2e test at 3 s
- [x] No secrets or real data; nothing logs a client key or context value
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages are permissive and recorded in `THIRD_PARTY_NOTICES`: none added (the provider is our own)
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Tested with `npm run check` and `npm run e2e` against the local API: both apps switched to the classic checkout within the 3 s timeout (the test took 806 ms) with no navigations.
