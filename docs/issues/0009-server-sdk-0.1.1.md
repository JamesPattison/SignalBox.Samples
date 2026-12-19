# #0009 [Web] Use server SDK 0.1.1

Type: Bug
Found by: final review of Stage 7
Status: Done

## What changes and why

`Pattisoft.Signalbox.Server` 0.1.0 stopped refreshing if a provider was shut down and then initialized again. 0.1.1 fixes that (DotnetSdk #0004). `dotnet-api` sets its provider once, so it was not affected in practice, but the sample should show the current SDK.

## Acceptance criteria

- Given `vendor/` and `dotnet-api/Directory.Packages.props`, then they name `Pattisoft.Signalbox.Server` 0.1.1 and 0.1.0 is gone.
- Given the sample's tests, when `npm run check` runs, then all pass.

## Self-review

- [x] Typecheck and lint pass with zero warnings; `dotnet build` with warnings as errors
- [x] All tests pass (`npm run check`, including 6 .NET tests on 0.1.1)
- [x] No secrets or real data
- [x] No new packages (version bump of our own package; notices unchanged)
- [x] `CHANGELOG.md` updated
