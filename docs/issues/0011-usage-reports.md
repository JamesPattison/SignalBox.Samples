# #0011 [SDK] Report flag usage from the samples

Type: Story
Points: 2
Status: Done

## What changes and why

Signalbox Stage 8 spec D5. The admin now shows when each flag was last read. The samples move to web provider 0.3.0 and server SDK 0.2.0 and report every 10 seconds, so the demo shows usage within a minute instead of the 60-second default.

## Acceptance criteria

- Given the React or Angular app, then it reports usage to `POST /client/v1/usage` every 10 s (`usageIntervalMs: 10_000`).
- Given the .NET sample, then it reports to `POST /sdk/v1/usage` every 10 s (`Signalbox:UsageInterval` `00:00:10`); `Signalbox:SendUsage` and `Signalbox:UsageInterval` are read from configuration.
- Given no sample reads `legacy-search`, then the admin shows it as unused.

## Self-review

- [x] `UsageTests.Checkout_ShouldReportUsageToApi`: the fake API records `/sdk/v1/usage`; watched failing before the host read `UsageInterval`
- [x] `vendor/` holds web provider 0.3.0 and server SDK 0.2.0; the old files are removed
- [x] `npm run check` green: React 9, Angular 9, e2e typecheck, .NET 14 tests, no vulnerable packages
- [x] README Usage reports section, CHANGELOG, version 0.5.0
