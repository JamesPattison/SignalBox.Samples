# Signalbox sample apps

Two small apps that read feature flags from **Signalbox**, Pattisoft's self-hosted feature flag service, through [OpenFeature](https://openfeature.dev) and `@pattisoft/signalbox-web-provider`:

- `react-app/`: React + Vite on `http://localhost:5174`
- `angular-app/`: Angular on `http://localhost:4200`

Each shows a user picker with four invented users and that user's values for the Demo project's three flags, plus a status line saying whether flags are live, cached or unavailable. A change in the admin UI shows as soon as it's saved, with no reload; polling every 30 seconds is the fallback. The end-to-end demo instructions are in the `signalbox-api` repository (`../Api/README.md` › Run the demo).

## Prerequisites

- Node.js 22.12 or later (npm 10 is fine for `npm run setup`; see AGENTS.md if `npm install` in `angular-app` fails)
- Chrome, for `npm run e2e` (Playwright drives the installed Chrome; no browser is downloaded)
- The Signalbox API on `http://localhost:5080` with its Demo data (see `../Api/README.md`)

## Run

```bash
npm run setup      # npm ci in the root and in each app
npm run dev        # both apps
```

## Test

```bash
npm run check      # each app's typecheck, lint, tests and npm audit of what it ships
npm run e2e        # demo step 2 in Chrome; needs the API running, starts the admin and both apps if needed
```

## The provider

Nothing is published while Signalbox is local-only, so `vendor/` holds the provider as a packed tarball of its released version, and both apps depend on that file. To pick up a new provider version, check it out in `../WebProvider` and run `npm run update:provider`. If the version changed, update the `@pattisoft/signalbox-web-provider` line in `react-app/package.json` and `angular-app/package.json` to the new file name, then run `npm install` in each app.

To work on the provider and an app together, link it instead:

```bash
cd ../WebProvider && npm run build && npm link
cd ../Samples/react-app && npm link @pattisoft/signalbox-web-provider   # or angular-app
```

`npm run setup` (or `npm ci` in the app) puts the vendored copy back.

## Where Signalbox appears

Only in `createProvider` (`react-app/src/createProvider.ts`, `angular-app/src/app/create-provider.ts`): the API URL, the Development client key `dev-client-key` `streaming: true` and a 30-second fallback poll. Everything else uses OpenFeature's SDK for the framework, so moving an app from LaunchDarkly or to another provider changes that one file.

To point an app at another API, set `VITE_SIGNALBOX_API_URL` in `react-app/.env` (see `.env.example`) or `apiUrl` in `angular-app/src/environments/environment.ts`. The API must list the app's origin for the client key.

See [AGENTS.md](AGENTS.md) for conventions, [docs/sdlc.md](docs/sdlc.md) for how changes are made and [docs/threat-model.md](docs/threat-model.md) for what the apps protect.
