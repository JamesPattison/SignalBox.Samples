# Signalbox sample apps

Two small apps that read feature flags from **Signalbox**, Pattisoft's self-hosted feature flag service, through [OpenFeature](https://openfeature.dev) and `@pattisoft/signalbox-web-provider`:

- `react-app/`: React + Vite on `http://localhost:5174`
- `angular-app/`: Angular on `http://localhost:4200`

Each shows a user picker and that user's flag values, and updates within about 5 seconds when a flag changes in the admin UI. The end-to-end demo instructions are in the `signalbox-api` repository (`../Api/README.md` › Run the demo).

## Prerequisites

- Node.js 22.12 or later
- The Signalbox API on `http://localhost:5080` with its Demo data (see `../Api/README.md`)

## Run

```bash
npm ci
npm run dev        # both apps
```

## Test

```bash
npm run check      # both apps' typecheck, lint and tests, then npm audit
npm run e2e        # demo step 2 in Chrome; needs the API running
```

## The provider

Nothing is published while Signalbox is local-only, so `vendor/` holds the provider as a packed tarball of its released version, and both apps depend on that file. To pick up a new provider version, check it out in `../WebProvider` and run `npm run update:provider`.

To work on the provider and an app together, link it instead:

```bash
cd ../WebProvider && npm run build && npm link
cd ../Samples && npm link @pattisoft/signalbox-web-provider -w react-app
```

See [AGENTS.md](AGENTS.md) for conventions and [docs/sdlc.md](docs/sdlc.md) for how changes are made.
