# #0005 [Web] Switching user while Signalbox is unreachable keeps the previous user's values

Type: Bug
Found by: Claude (Stage 5 final review)
Status: Done

## What changes and why

With the API down, picking a user this browser hasn't loaded makes the provider's context change fail. OpenFeature then emits Error but not ContextChanged, and both SDKs' flag hooks re-evaluate only on Ready, ContextChanged and ConfigurationChanged. The panel keeps showing the previous user's values (for example Bob's new checkout under Hana's name) while the status line says "showing the defaults in code". Each app must re-read its flags whenever the provider's status changes.

## Acceptance criteria

- Given Bob is shown and the provider fails the switch to Hana, when Hana is picked, then the panel shows the values for Hana (the defaults), not Bob's, and the status line says flags are unavailable.

## Audit events

None.

## Self-review

- [x] Typecheck and lint pass with zero warnings (`npm run typecheck`, `npm run lint`)
- [x] All tests pass (`npm test`): React 9, Angular 9; `npm run check` exits 0; `npm run e2e` 1 passed live
- [x] New behaviour has tests: `App_pickUserWhileUnavailable_shouldNotKeepPreviousUsersValues` in both apps. Angular failed first (Bob's "New checkout" stayed under Hana) and passes with the fix. React passed before the fix: react-sdk suspends the panel while reconciling and re-mounts it, so it re-reads flags; the test stays as a regression guard.
- [x] No secrets or real data; evaluation contexts and keys are never logged
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages: none
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Fix: Angular's provider status is now one root `ProviderStatusService`; the app rebuilds the flag panel whenever the status changes, so its flags are read again after an Error that follows a failed switch.
