# #0012 [SDK] Stage 8 review fixes: new packages, no self-link

Type: Bug
Found by: Stage 8 final review
Status: Done

## What changes and why

- Vendors web provider 0.3.1 and server SDK 0.2.1. Both cap usage counts at 1,000,000 per entry, so the API never refuses a report.
- Removes `"signalbox-samples": "file:.."` from the React and Angular apps. A stray install had added it, and it made `react-app/node_modules/signalbox-samples` a link back to the repository root, which contains `react-app` itself. Tools that follow links could loop on it.

## Acceptance criteria

- Given a clean `npm ci` in each app, then `node_modules/signalbox-samples` does not exist and the lock files don't mention it.
- `npm run check` passes.

## Self-review

- [x] `npm ci` and `npm run check` green: React 9, Angular 9, e2e typecheck, .NET 14, no vulnerable NuGet packages
- [x] The Angular app's `npm audit` reports 19 advisories (18 moderate, 1 high) in Angular CLI build tooling. The lock file committed in 0.5.0 already had them, so this change didn't add them
- [x] Version 0.5.1, `CHANGELOG.md` updated
