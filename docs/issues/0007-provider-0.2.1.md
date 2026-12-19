# #0007 [Web] Use provider v0.2.1

Type: Story
Points: 1
Status: Done

## What changes and why

Provider v0.2.1 fixes a refused change stream reopening each time the tab is shown (provider #0004). Both apps move to it; nothing else changes.

## Acceptance criteria

- Given either app, when it installs, then it uses `pattisoft-signalbox-web-provider-0.2.1.tgz` and its tests and the e2e test still pass.

## Audit events

None.

## Self-review

- [x] Typecheck and lint pass with zero warnings
- [x] All tests pass (`npm run check`): React 9/9, Angular 9/9; `npm run e2e` 1/1
- [x] New behaviour has tests: none new here; the fix is tested in the provider
- [x] No secrets or real data
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages: none
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated
