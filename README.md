# Signalbox sample apps

Small apps that read feature flags from **Signalbox**, Pattisoft's hosted feature flag service, through [OpenFeature](https://openfeature.dev):

- `react-app/`: React + Vite on `http://localhost:5174`, with `@pattisoft/signalbox-web-provider`
- `angular-app/`: Angular on `http://localhost:4200`, with `@pattisoft/signalbox-web-provider`
- `dotnet-api/`: an ASP.NET minimal API on `http://localhost:5090`, with the server SDK `Pattisoft.Signalbox.Server`

Each shows a user picker with four invented users and that user's values for the Demo product's three flags, plus a status line saying whether flags are live, cached or unavailable. A change in the admin UI shows as soon as it's saved, with no reload; polling every 30 seconds is the fallback. The end-to-end demo instructions are in the `signalbox-api` repository (`../Api/README.md` › Run the demo).

## Prerequisites

- Node.js 22.12 or later (npm 10 is fine for `npm run setup`; see AGENTS.md if `npm install` in `angular-app` fails)
- Chrome, for `npm run e2e` (Playwright drives the installed Chrome; no browser is downloaded)
- The Signalbox API on `http://localhost:5080` with its Demo data (see `../Api/README.md`)
- The .NET 10 SDK, for `dotnet-api` (and for `npm run check`, which runs its tests)

## Run

```bash
npm run setup      # npm ci in the root and in each app
npm run dev        # both apps
npm run dotnet:dev # the .NET sample on :5090
```

## Test

```bash
npm run check      # each app's typecheck, lint, tests and npm audit of what it ships
npm run e2e        # demo step 2 in Chrome as Ava (dev sign-in); needs the API running in Development, starts the admin and both apps if needed
```

## The provider

Nothing is published while Signalbox is local-only, so `vendor/` holds the provider as a packed tarball of its released version, and both apps depend on that file. To pick up a new provider version, check it out in `../WebProvider` and run `npm run update:provider`. If the version changed, update the `@pattisoft/signalbox-web-provider` line in `react-app/package.json` and `angular-app/package.json` to the new file name, then run `npm install` in each app.

To work on the provider and an app together, link it instead:

```bash
cd ../WebProvider && npm run build && npm link
cd ../Samples/react-app && npm link @pattisoft/signalbox-web-provider   # or angular-app
```

`npm run setup` (or `npm ci` in the app) puts the vendored copy back.

## The .NET sample

`dotnet-api` shows a backend reading the same flags as the browsers. It downloads the Development environment's flags and rules once with the server key `dev-server-key` (`appsettings.Development.json`) and evaluates them in-process, so a request never waits on Signalbox. With streaming on, a save in the admin reaches it in well under a second.

```bash
curl http://localhost:5090/checkout/user-bob     # {"user":"user-bob","checkout":"new","banner":"Welcome to Signalbox"}
curl http://localhost:5090/checkout/user-alice   # ... "checkout":"classic" ...
curl http://localhost:5090/health                # {"provider":"Ready"}
curl http://localhost:5090/targeting/user-chen   # the context, and each flag's value, variant and reason
```

### Targeting on a backend

`GET /targeting/{userKey}` shows targeting at work. It returns the evaluation context the sample built for the user and, for each Demo flag, the value, the variant (the variation's position, `"0"` or `"1"`) and the reason. `?country=` and `?plan=` replace the user's own values, so you can make a rule match without changing users. The context never leaves the sample: the SDK evaluates it in-process against the rules it downloaded.

```bash
curl http://localhost:5090/targeting/user-chen
# {"user":"user-chen","context":{"targetingKey":"user-chen","country":"DE","name":"Chen","plan":"beta"},
#  "flags":[{"flag":"new-checkout","value":"false","variant":"1","reason":"FALLTHROUGH"},
#           {"flag":"banner-text","value":"Welcome to Signalbox","variant":"0","reason":"FALLTHROUGH"},
#           {"flag":"beta-dashboard","value":"true","variant":"0","reason":"RULE_MATCH"}]}
```

- **A segment rule.** `beta-dashboard` has a rule "is in segment Beta testers", and the segment includes Chen, so Chen gets `true` with `RULE_MATCH`; everyone else falls through to `false`.
- **An attribute rule.** In the admin, add a rule to `banner-text` in Development: `country` is one of `GB`, serve "Welcome, UK visitors" (demo step 4). Within a second `/targeting/user-alice` (GB) shows the UK banner with `RULE_MATCH`, `/targeting/user-bob` (US) still falls through, and `/targeting/user-bob?country=GB` matches. Remove the rule afterwards.
- **A rollout.** `new-checkout` serves 25% `true` and 75% `false` by the user's key, and reports `FALLTHROUGH` because the rollout is the flag's fallthrough. Bob lands in the 25%.
- Try your own: add a rule on `plan` (for example `plan` is one of `pro`) and compare `/targeting/user-bob` with `/targeting/user-bob?plan=pro`.

The users are the same four invented users as the web apps (`DemoUsers.cs`); an unknown user is a 404. If Signalbox is down when it starts, it still starts: checkouts are `classic` with the banner "Welcome" (the defaults in code) and `/health` says `Error` until Signalbox is back.

A server key is a secret: it reads every rule and segment member. Outside Development, set `Signalbox:ServerKey` with `dotnet user-secrets` or the `SIGNALBOX__SERVERKEY` environment variable; the sample won't start without one. Never put a server key in a browser app.

`vendor/` holds the SDK and its engine as `.nupkg` files (no NuGet feed while Signalbox is local-only). To pick up a new SDK version, check it out in `../DotnetSdk` and run `npm run update:server-sdk`; if the version changed, update `dotnet-api/Directory.Packages.props`.

## Usage reports

All three samples report how often they read each flag, every 10 seconds (`usageIntervalMs: 10_000` in both apps' `createProvider`, `Signalbox:UsageInterval` `00:00:10` in the .NET sample), so after a minute of clicking the admin's flag list shows when each flag was last read. Real apps keep the 60-second default. Reports carry counts per flag and variation only, never the user or context. No sample reads `legacy-search`, so the admin shows it as **Unused 7+ days**.

## Where Signalbox appears

In the web apps, only in `createProvider` (`react-app/src/createProvider.ts`, `angular-app/src/app/create-provider.ts`): the API URL, the Development client key `dev-client-key` `streaming: true` and a 30-second fallback poll. Everything else uses OpenFeature's SDK for the framework, so moving an app from LaunchDarkly or to another provider changes that one file. In the .NET sample, only in `SignalboxProviderHost.cs` and the `Signalbox` configuration section.

To point an app at another API, set `VITE_SIGNALBOX_API_URL` in `react-app/.env` (see `.env.example`) or `apiUrl` in `angular-app/src/environments/environment.ts`. The API must list the app's origin for the client key.

See [AGENTS.md](AGENTS.md) for conventions, [docs/sdlc.md](docs/sdlc.md) for how changes are made and [docs/threat-model.md](docs/threat-model.md) for what the apps protect.
