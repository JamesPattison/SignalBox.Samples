# #0004 [Web] Test demo step 2 end to end

Type: Story
Points: 3
Status: To Do

## What changes and why

The brief's optional Playwright test: prove in a real browser that turning `new-checkout` off in the admin UI updates both sample apps within about 5 seconds, with no reload. It drives the installed Chrome, needs the API running, and starts the admin UI and both apps if they aren't already.

## Acceptance criteria

- Given the API is not running, when `npm run e2e` runs, then it fails at once saying the API must be started.
- Given the stack is running and Bob is picked in both apps, when `new-checkout` is switched off in the admin UI, then both apps show "Classic checkout" within 10 s without navigating.
- Given the test ends, pass or fail, then `new-checkout` is on again.

## Audit events

None in this repository (the API audits the two `FlagConfigUpdated` changes).

## Self-review

(Copied from `.github/pull_request_template.md` when the Story finishes.)
