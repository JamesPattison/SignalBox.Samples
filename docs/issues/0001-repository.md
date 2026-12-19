# #0001 [Web] Set up the samples repository and workspace

Type: Story
Points: 2
Status: Done

## What changes and why

The demo script needs a React app on `:5174` and an Angular app on `:4200` (decisions P1, P4). This sets up `signalbox-samples`: the hygiene files every Pattisoft repository has, an npm workspace so one `npm ci` installs both apps and the e2e test, a root `dev` script that starts both apps, and the provider vendored as a packed tarball of its `v0.1.0` tag until GitHub Packages exists.

## Acceptance criteria

- Given a fresh clone next to `WebProvider`, when `npm ci` runs at the root, then every workspace installs without building the provider.
- Given the root, when `npm run check` runs, then each app's checks and `npm audit` run, and it exits 0.
- Given a new provider version is checked out in `../WebProvider`, when `npm run update:provider` runs, then `vendor/` holds that version's tarball and nothing else.

## Audit events

None.

## Self-review

- [x] Typecheck and lint pass with zero warnings (`npm run typecheck`, `npm run lint`)
- [x] All tests pass (`npm test`): npm run check exits 0 (stub workspaces; the apps arrive in #0002 and #0003)
- [x] New behaviour has tests: every acceptance criterion above has at least one
- [x] No secrets or real data
- [x] `npm audit --omit=dev` reports no vulnerabilities
- [x] New packages are permissive and recorded in `THIRD_PARTY_NOTICES`: concurrently (MIT, dev)
- [x] AGENTS.md conventions followed
- [x] `CHANGELOG.md` updated

Notes: the provider is vendored as `npm pack` output of WebProvider v0.1.0 (60 files: dist, README, CHANGELOG, LICENSE), so a fresh clone installs it like a published package; a symlinked provider would load a second copy of @openfeature/web-sdk from its own node_modules.
