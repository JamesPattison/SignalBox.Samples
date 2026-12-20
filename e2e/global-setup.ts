const Api = 'http://localhost:5080';

/** Signs in as Ava through the API's development picker and returns the session cookie, or fails with what to do. */
async function signInAsAva(): Promise<string> {
  const response = await fetch(`${Api}/auth/dev-sign-in`, {
    method: 'POST',
    body: new URLSearchParams({ email: 'ava@example.com', returnUrl: '/' }),
    redirect: 'manual',
    signal: AbortSignal.timeout(3_000),
  }).catch(() => undefined);
  const cookie = response?.headers.getSetCookie().map((header) => header.split(';')[0]).join('; ');
  if (!cookie) {
    throw new Error(`The Signalbox API is not running in Development: ${Api}/auth/dev-sign-in did not sign in. Start it first (in ../Api: docker compose up -d, then dotnet run --project Signalbox.Api).`);
  }
  return cookie;
}

/** Fails the run at once, with what to do, when the Signalbox API isn't answering or the Demo product is missing: nothing else works without them. */
export default async function globalSetup(): Promise<void> {
  const cookie = await signInAsAva();
  const products = `${Api}/admin/v1/companies/demo/products`;
  const response = await fetch(products, { headers: { cookie }, signal: AbortSignal.timeout(3_000) });
  const body = response.ok ? await response.json() as { items: { key: string }[] } : { items: [] };
  if (!body.items.some((product) => product.key === 'demo')) {
    throw new Error(`Ava can't see the Demo product: ${products} answered ${String(response.status)}. Is the API seeded (Signalbox:Seed:Demo)?`);
  }
}
