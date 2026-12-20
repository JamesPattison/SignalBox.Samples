# Changelog

All notable changes to the Signalbox sample apps are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.2] - 2026-12-20

### Changed

- #0013 The end-to-end test signs in as Ava through the development sign-in and uses the admin's company routes (`/c/demo/p/demo/e/dev/flags`) (#0013).

## [0.5.1] - 2026-12-19

### Fixed

- Uses web provider 0.3.1 and server SDK 0.2.1, which cap usage counts at the API's limit. Removed a stray `signalbox-samples` dependency that linked each app's `node_modules` back to the repository root. (#0012)

## [0.5.0] - 2026-12-19

### Added

- Flag usage: the apps use web provider 0.3.0 and the .NET sample server SDK 0.2.0, and all three report flag reads every 10 seconds, so the admin's Last used column fills in within a minute. The .NET sample reads `Signalbox:SendUsage` and `Signalbox:UsageInterval`. (#0011)

## [0.4.0] - 2026-12-19

### Added

- `dotnet-api`: `GET /targeting/{userKey}` shows the evaluation context the sample builds and each Demo flag's value, variant and reason (`RULE_MATCH`, `FALLTHROUGH`, …); `?country=` and `?plan=` replace the user's own values so a rule can be made to match. The README walks through a segment rule, the GB rule and the rollout. (#0010)

## [0.3.1] - 2026-12-19

### Fixed

- `dotnet-api` uses `Pattisoft.Signalbox.Server` 0.1.1, which keeps refreshing flags when a provider is shut down and initialized again. (#0009)

## [0.3.0] - 2026-12-19

### Added

- `dotnet-api`: a minimal ASP.NET API on `http://localhost:5090` reading the same flags through OpenFeature and `Pattisoft.Signalbox.Server` 0.1.0 with `dev-server-key`. `GET /checkout/{userKey}` returns the user's checkout (`new` or `classic`) and banner; `GET /health` returns the provider status. Signalbox is named only in `SignalboxProviderHost`. `npm run check` also runs its tests; `npm run update:server-sdk` repacks the SDK into `vendor/`. (#0008)

## [0.2.1] - 2026-12-19

### Changed

- Both apps use provider v0.2.1, which keeps the change stream closed after a `401` or `403` instead of reopening it whenever the tab is shown. (#0007)

## [0.2.0] - 2026-12-19

### Changed

- Both apps use the provider's new streaming option (provider v0.2.0): admin changes show as soon as they're saved, with polling every 30 s as the fallback. The status line says "Live: changes show as soon as they're saved." The e2e test now expects both apps to update within 3 s. (#0006)

## [0.1.0] - 2026-12-19

### Added

- README: where Signalbox appears in each app, pointing an app at another API, linking the provider per app; `docs/threat-model.md`.
- An end-to-end test of demo step 2 in the installed Chrome: Bob in both apps, new-checkout switched off in the admin UI, both apps show the classic checkout within 10 s without reloading, then the flag is switched back on (`npm run e2e`, needs the API). (#0004)
- Angular sample app on :4200: the same user picker, flag cards, raw values and provider status line as the React app, through OpenFeature's Angular SDK. Each app and the e2e test are now separate npm projects with their own lockfiles (`npm run setup` installs all three). (#0003)
- React sample app on :5174: a user picker (Alice, Bob, Chen, Hana), the three Demo flags as a banner, a checkout card and a beta card, the raw values, and a status line for the provider; polls every 5 s. (#0002)
- The repository: licence, AGENTS.md, SDLC docs, local issue tracking, root scripts for both apps and the e2e test, and the provider vendored from its v0.1.0 tag. (#0001)

### Fixed

- Angular app: picking a user while Signalbox is unreachable no longer leaves the previous user's values on screen; the flag panel re-reads its flags on every provider status change. (#0005)

