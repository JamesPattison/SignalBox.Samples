# Threat model — Signalbox sample apps

The sample apps are single-page apps in an end user's browser. They send an evaluation context to the Signalbox API's `POST /client/v1/evaluate` through `@pattisoft/signalbox-web-provider` and show what comes back. They hold no secrets and no data of their own. The API's threat model (`../Api/docs/threat-model.md`) covers the server side, and the provider's (`../WebProvider/docs/threat-model.md`) covers caching and requests.

Reviewed at the end of every stage, and in any change that adds a request, a stored value or a context attribute (see [sdlc.md](sdlc.md)).

## Assets

| Asset | Where it lives | Sensitivity |
| --- | --- | --- |
| The client key `dev-client-key` | `createProvider` in each app, so in the shipped bundle | **Public by design**, like a LaunchDarkly client-side ID: anyone can read it from the page. It only reads flags marked available to browsers, and the API accepts it only from the origins listed for it (`http://localhost:5174`, `http://localhost:4200`). |
| The server key `dev-server-key` | `dotnet-api/src/Signalbox.Sample.Api/appsettings.Development.json` | **Secret** in any real environment: a server key downloads every flag, rule and segment member key of its environment. This one is a fake Demo key for local use only. |
| The evaluation context | Built from the picked demo user (`toContext`); sent in each request body. The provider's `localStorage` cache is keyed by a SHA-256 of the API, client key and context, so the context itself is not stored | Low here: the four users are invented. In a real app it describes a real person, so it must not carry anything secret. |
| Flag values | The provider's cache (`localStorage`) and the page | Low: anything a browser can read, the user can read. Flags that must stay internal are not made available to browsers. |

## Trust boundary

**Browser ↔ evaluate API.** Everything in the browser is controlled by the user, including the context. The API treats the client key as an identifier, not a secret, and checks the request's `Origin` against the key's allowed origins.

## Threats and mitigations

| STRIDE | Threat | Mitigation | Proved by |
| --- | --- | --- | --- |
| Spoofing | Someone copies the client key into another site to read flags | The API accepts the key only from its allowed origins; the key reads only browser-available flags; it can be revoked in the admin UI and stops working at once | API integration tests (origin refusal); Stage 4 live check (revoke) |
| Tampering | A user edits their context (for example `plan: "beta"`) to get a flag | Accepted: client-side flags are for presentation, never for access control. Anything that grants access must be checked on a server with a server-side evaluation. | By design; stated here and in the provider README |
| Information disclosure | Context values or keys leak through logs | No logging in either app (`no-console: error`); the provider never logs contexts or keys | ESLint in `npm run check` |
| Information disclosure | Personal data put into the context ends up in request bodies (and server logs, if the API ever logged bodies) | The demo context is invented data only; this document and AGENTS.md say never to put secrets or more personal data than targeting needs into a context | Review (AGENTS.md conventions) |
| Tampering | A flag value injects script into the page (XSS) | React and Angular escape text; `react/no-danger` bans `dangerouslySetInnerHTML`; the Angular templates bind text only (no `innerHTML`) | ESLint in `npm run check` |
| Information disclosure | The .NET sample's server key (`dev-server-key`) leaks | It is a secret: it downloads every rule and segment member key. It lives only in `appsettings.Development.json` (a fake key for the local Demo); any other environment must supply `Signalbox:ServerKey` from user secrets or the environment, and the sample refuses to start without one. The sample never logs it, and never sends it from a browser (the API would refuse it). | `SignalboxProviderHost`; API integration tests (Origin refusal) |
| Denial of service | Signalbox is down when the .NET sample starts | Start-up still succeeds; every request gets the defaults in code (`classic`, "Welcome") and `/health` says Error until the provider recovers | `ApiDownTests` › `Checkout_WhenSignalboxIsDownAtStartup_ShouldServeDefaultsAndReportError` |
| Denial of service | The API or database goes away and the apps break | The provider serves its cache and reports Stale; with nothing cached the apps show the defaults in code and say so; the status line tells the audience which | `ProviderStatusLine_onStale_…`, `ProviderStatusLine_onError_…` in both apps; live demo step 6 |

## Gaps (accepted for local use)

- **Dev-only advisories in the Angular build tools** (`@angular/build` and `@angular/cli` 21 pull in `css-what`, `glob`, `minimatch`, `semver` and `tar` versions with moderate and one high advisory). They run only on the developer's machine and are not shipped; `npm audit --omit=dev` is clean. They go away with Angular 22, which needs Node 22.22.3 or later.
- **Flag values are cached in `localStorage`** under each app's namespace (`signalbox-react`, `signalbox-angular`), as the provider does by design. Any script on the same origin can read them; a real app that shows sensitive values should pass `storage: null`.
