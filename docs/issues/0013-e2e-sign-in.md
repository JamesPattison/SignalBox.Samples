# #0013 [Web] End-to-end test signs in to the admin and release 0.5.2

Type: Feature
Found by: Stage 9 plan
Status: Done

The admin now needs a signed-in person, and its routes name the company (Stage 9), so the demo step 2 end-to-end test signs in.

- `e2e/global-setup.ts` signs in as Ava through the API's `POST /auth/dev-sign-in` and checks she can see the Demo product in `admin/v1/companies/demo/products`; it fails at once, with what to do, if the API isn't running in Development or isn't seeded.
- `demo-step-2.spec.ts` opens `http://localhost:5173/c/demo/p/demo/e/dev/flags`, picks Ava on the development sign-in page, and comes back to the flags.
- README: "product" wording, and the e2e line says it signs in as Ava.
- Release 0.5.2. Checked against API 0.9.1 and admin 0.4.1: the e2e passes, web provider tests 153/153, server SDK tests 58/58.
