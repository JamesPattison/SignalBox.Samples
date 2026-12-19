# #0008 [Web] A .NET backend sample using the server SDK

Type: Story
Points: 3
Status: Done

## What changes and why

Stage 7 adds a .NET server SDK. The samples show how a backend uses it: `dotnet-api` is a minimal ASP.NET API that reads the same Demo flags as the web apps, through OpenFeature, with the Development server key. Demo step 7 ("A backend sees the same flags") runs it.

## Acceptance criteria

- Given the Demo seed, when `GET /checkout/user-bob` is called, then it returns `{ "user": "user-bob", "checkout": "new", "banner": "Welcome to Signalbox" }`; Alice gets `classic`.
- Given an unknown user, then `GET /checkout/{userKey}` returns 404.
- Given new-checkout is switched off in Signalbox, when the provider has picked up the change, then Bob gets `classic`.
- Given the provider is Ready, then `GET /health` returns `{ "provider": "Ready" }`.
- Given Signalbox is down when the sample starts, then it starts anyway, checkouts return the defaults in code (`classic`, "Welcome") and `/health` returns `Error`.
- Given `npm run check`, then the .NET tests and the vulnerable-package check run too.

## Self-review

- [x] Typecheck and lint pass with zero warnings; `dotnet build` with warnings as errors
- [x] All tests pass (`npm run check`, which now includes `dotnet test`): 6 .NET tests, three runs in a row
- [x] Live check: the sample against the local API served Bob `new` and Alice `classic`; switching new-checkout off in the admin API made Bob `classic` 17 ms after the save, and restoring it made him `new` 13 ms later
- [x] No secrets or real data (`dev-server-key` is the fake local Demo key; tests use a made-up key)
- [x] `npm audit` and `dotnet list package --vulnerable` report nothing
- [x] New packages are permissive and recorded in `THIRD_PARTY_NOTICES`
- [x] `CHANGELOG.md` updated
