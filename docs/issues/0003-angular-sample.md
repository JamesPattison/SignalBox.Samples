# #0003 [Web] Add the Angular sample app

Type: Story
Points: 3
Status: To Do

## What changes and why

Demo step 1: an Angular app on `:4200` with a user picker and the picked user's flag values, read through OpenFeature's Angular SDK and the Signalbox provider, polling every 5 s so admin changes show without a reload (step 2). A status line says when the app is serving cached values (step 6).

## Acceptance criteria

- Given Alice (GB, pro), when the app opens, then it shows her values for `new-checkout`, `banner-text` and `beta-dashboard`.
- Given the picker, when Bob is picked, then the values shown are Bob's.
- Given Chen (a beta tester), when picked, then the beta dashboard card appears.
- Given a flag missing from the response, when the app renders, then that flag shows the default in code.
- Given the provider reports Stale or Error, when the status line renders, then it says the app is showing the last values, or the defaults.
- Given the provider settings, when it is created, then it polls every 5 s with `dev-client-key` against the configured API URL.

## Audit events

None.

## Self-review

(Copied from `.github/pull_request_template.md` when the Story finishes.)
