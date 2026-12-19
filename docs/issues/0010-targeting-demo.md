# #0010 [Web] Targeting demo in the .NET sample

Type: Story
Points: 2
Status: Done

## What changes and why

The .NET sample shows that a backend gets flag values, but not why. `GET /targeting/{userKey}` shows the evaluation context the sample builds and, for each Demo flag, the value, variant and reason, so a reader can watch targeting rules work on a backend. Optional `country` and `plan` query values replace the user's own, so a rule can be made to match without changing the user.

## Acceptance criteria

- Given the Demo seed, when `GET /targeting/user-chen` is called, then `beta-dashboard` is `true` with reason `RULE_MATCH`, because Chen is in the Beta testers segment; Bob gets `false` and falls through.
- Given a rule "country is one of GB" on banner-text (demo step 4), then Alice gets "Welcome, UK visitors" by rule, Bob gets the default, and `GET /targeting/user-bob?country=GB` gets the UK banner.
- Given `?country=GB&plan=pro`, then the response's context shows those values, not the user's own.
- Given an unknown user, then 404.

## Self-review

- [x] Typecheck and lint pass with zero warnings; `dotnet build` with warnings as errors
- [x] All tests pass (`npm run check`): 13 .NET tests (7 new in `TargetingTests`), three runs in a row; the 6 new targeting tests failed before the endpoint existed
- [x] Live check: against the local API, Chen got `beta-dashboard` by `RULE_MATCH`; adding "country is one of GB" to banner-text in Development gave Alice and `user-bob?country=GB` the UK banner by `RULE_MATCH` while Bob fell through; the rule was removed afterwards
- [x] No secrets or real data; the context is returned to the caller only, never logged or sent to Signalbox
- [x] No new packages
- [x] `CHANGELOG.md` updated
