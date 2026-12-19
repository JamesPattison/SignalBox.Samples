# AGENTS.md — signalbox-samples

> **Signalbox** by **Pattisoft**. This repository holds the two demo apps the demo script is written around: a React app (`react-app/`, `:5174`) and an Angular app (`angular-app/`, `:4200`), each reading flags through OpenFeature and `@pattisoft/signalbox-web-provider`, plus an end-to-end test (`e2e/`). The API, the product docs and the end-to-end demo instructions live in `signalbox-api` (`..\Api`).

> Canonical copy: signalbox-api AGENTS.md › Standing orders. Keep this section in step with it.

## Standing orders

These apply to every task. If a request conflicts with one, say so and ask; don't quietly pick one.

### Work tracking

- Every change starts from an issue in the tracker. Nothing is built without one.
- Work is a **Story**, estimated when it's created with Story Points 1, 2, 3, 5 or 8. A real defect is a **Bug**: record who found it, leave it unestimated, and never convert it to a Story. Don't create "Task" issues.
- Each Story has a plain description of what changes and why, and **Given / When / Then** acceptance criteria. A change that spans areas gets one Story per area, titled `[DB] ...`, `[API] ...`, `[Web] ...`, `[Core] ...`.
- A design change gets **new** issues. Never retitle, rewrite or reopen an existing issue; touch one only to change its status, or when the developer names it. A replaced issue is closed as superseded, with a comment linking its replacement.
- Keep status in step with the work: **In Progress** when you start it or open its PR, **Done** when every PR for it has merged.
- A finished change gets its issue, commit and PR in the same session. Never leave finished work uncommitted.
- Until a GitHub remote exists, Stories live in this repository's `docs/issues/` and PRs are local squash-merges — see `docs/sdlc.md`. Cross-repository references use `pattisoft/<repo>#<n>`.

### Branches, commits and PRs

- `master` is the default branch (protected once a remote exists). Branch from it as `feature/<issue>-<short-name>` (`bugfix/<issue>-<short-name>` for a Bug).
- PR title: `#<issue> | <what changes, as a plain sentence> (Core|DB|API|Web)`.
- Within a change the order is DB migration, then API, then web. A web PR merges only after the API it needs has merged.
- Fill in the PR template: what changed, why, how it was tested, security impact, linked issue. Write the description to a file and pass it by path; then read the PR back to check it.
- Commits are signed and use Conventional Commit messages (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
- Merge only when every required check is green and the review is done: **squash**, delete the source branch, merge message `<PR title> (#<n>)`. Never set auto-complete.
- No one approves their own PR. While there's only one developer, the self-review checklist in the PR template is mandatory and recorded on the PR (see `docs/sdlc.md`).
- After every push, read the PR's review and code-scanning threads. Fix real findings; reply on the thread when something is by design. If a check still fails because something is by design, ask the developer before merging.
- A red build: fix review comments first, then failing tests, then coverage.
- One issue per PR. Keep PRs small enough to review in one sitting.
- Whenever you mention a PR, a CI run or anything a person must act on, give its full link.

### Environments, data and secrets

- This product runs **locally only** for now. Never deploy anything, and never run infrastructure tools (`terraform apply` and the like).
- Seed and test data are **fake**. Never put real customer data, real user data, or anything from any employer's systems, code, tickets or documents into this repo.
- The **Demo** project in the local database is safe to reset and reseed. Never reset a database you didn't create.
- Never print or commit secrets, keys or connection strings. Locally they live in an uncommitted `.env`.

### Built to be licensed

Signalbox starts as a local demo but may be licensed and installed by customers on their own infrastructure. Every change must keep that possible:

- One customer per install, with their own database. No multi-tenancy, no Pattisoft-hosted dependency, no data leaving the install.
- All configuration from environment variables or config files. Never hard-code hosts, ports, origins, identity providers or connection strings.
- Migrations are forward-only and safe to run on an existing install. Never edit a merged migration.
- No telemetry, analytics or update checks unless a setting turns them on, off by default.
- Licensing code, when it arrives, lives behind one interface. **Flag evaluation must never fail or degrade because of licensing.** Development runs with a built-in development licence.

### Local working copy

- Branch in place. No git worktrees and no new top-level folders.
- Another session or person may have uncommitted work in the checkout. Don't stash, reset or switch branches away from it: stage only your own files by name, or ask.

### Dependencies and licensing

This product will be sold, so every dependency must be safe to ship.

- The product is proprietary: `LICENSE` reads `Copyright (c) 2026 Pattisoft. All rights reserved.` Never add an open-source licence file, licence headers that contradict it, or code you can't relicense.
- Only add packages under permissive licences: MIT, BSD, Apache-2.0. Record each new one in `THIRD_PARTY_NOTICES` in the same PR.
- **Banned:** anything GPL, AGPL, RPL or commercial-only; MediatR 13+; AutoMapper 15+; FluentAssertions 8+; MassTransit 9+. Use AwesomeAssertions for assertions.
- Never copy code from Unleash (AGPLv3) or Flipt v2 (Fair Core License). Code from MIT/BSD/Apache projects may be adapted with attribution in `THIRD_PARTY_NOTICES`.

### Tests

- Agents write tests themselves in the main session, not through sub-agents, and run them before raising the PR.
- Names say what things are (`OtherProjectId`, `AliceUserKey`, `CheckoutFlagKey`), never `T1`, `R1` or `A1` shorthand. Every fixture property gets a doc comment.

### Wording

Use the product's vocabulary consistently in code, UI text, issues and docs:

| Say | Not |
| --- | --- |
| flag | toggle, switch, feature |
| variation | value, option (for a flag's possible values) |
| rule, clause | condition, filter |
| segment | group, audience |
| project, environment | app, stage |
| client key | API key, token (for browser keys) |
| evaluation context | user object, attributes bag |

---

## 1. What these apps are

Examples, kept small enough to read in one sitting. `dotnet-api` is a minimal ASP.NET API that returns a demo user's checkout and banner from the same flags, through OpenFeature and the server SDK; Signalbox is named only in `SignalboxProviderHost.cs`. Each web app shows a user picker with four invented demo users and that user's values for the three Demo flags, and a status line for the provider. They are what a team migrating from LaunchDarkly copies: app code depends on OpenFeature's SDK for its framework, and Signalbox is named in exactly one file per app (`createProvider`).

## 2. Layout

```
package.json       scripts over the three projects: `setup`, `dev` (both apps), `check`, `e2e`
vendor/            the web provider as a packed tarball and the server SDK and engine as .nupkg files (no package feed yet)
scripts/           update-provider.mjs (../WebProvider) and update-server-sdk.mjs (../DotnetSdk and ../Api)
react-app/         React 19 + Vite, :5174 (its own package.json and lockfile)
angular-app/       Angular 21 standalone, zoneless, :4200 (its own package.json and lockfile)
e2e/               Playwright (installed Chrome): demo step 2 against the running stack
dotnet-api/        ASP.NET minimal API on :5090 with the server SDK; NUnit tests with WebApplicationFactory and a fake Signalbox handler
docs/              sdlc.md, threat-model.md, issues/
```

## 3. Conventions

- Strict TypeScript. Named exports only (framework entry and config files excepted).
- One component or function per file. Functions of about 20 lines at most; components about 60.
- The provider is created in one file per app; components use only the OpenFeature SDK.
- The apps never cache flag values themselves: the provider and OpenFeature own that.
- **No logging** (`no-console: error`): never log contexts or keys.
- The two apps show the same texts and labels, so the e2e test and the demo script work on either.
- Demo users are invented and live in `users.ts` in each app (duplicated on purpose: each app is a complete example).
- Accessible by default: labelled controls, `role="status"` for the provider status, colour never the only signal.

## 4. Testing

- React: Vitest with happy-dom and Testing Library. Angular: `ng test` (Vitest runner) with jsdom and TestBed.
- Tests use OpenFeature's `TypedInMemoryProvider` (and a tiny provider that emits Stale or Error), never the network.
- e2e: `npm run e2e` needs the API running; it starts the admin and both apps if they aren't already.
- Test names read `subject_withCondition_shouldExpectation`, with `// Arrange`, `// Act`, `// Assert` comments.

## 5. Build, run, test

```bash
npm run setup      # npm ci in the root and in each app (no npm workspaces: see below)
npm run dev        # React :5174 and Angular :4200 (needs the API on :5080)
npm run check      # each app's typecheck, lint, tests and npm audit of what it ships, then dotnet test and the vulnerable-package check
npm run dotnet:dev # the .NET sample on :5090
npm run e2e        # demo step 2 in Chrome, against the running API
```

Each app is its own npm project. One npm workspace would hoist two Vitest majors (React uses Vitest 5, `@angular/build` 21 needs Vitest 4), and npm 10.9 crashes resolving that tree. If `npm install` in `angular-app` fails with "reading 'edgesOut'", run `npx npm@11 install` there; `npm ci` works on npm 10.

## 6. Anti-patterns — do NOT do these

- Naming Signalbox outside `createProvider`.
- Caching flag values in app state or storage.
- Real people or real data in the demo users.
- Logging contexts or keys. Deploying anything.
- A server key anywhere but `appsettings.Development.json` (the fake Demo key), user secrets or the environment.

## 7. When in doubt

Read the API's `docs/design-brief.md` and `docs/superpowers/specs/2026-12-18-signalbox-v1-decisions.md`. If a request conflicts with a standing order, say so and ask.
