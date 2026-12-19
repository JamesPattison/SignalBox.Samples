/** Fails the run at once, with what to do, when the Signalbox API isn't answering: nothing else works without it. */
export default async function globalSetup(): Promise<void> {
  const api = 'http://localhost:5080/admin/v1/projects';
  const answered = await fetch(api, { signal: AbortSignal.timeout(3_000) }).then((response) => response.ok, () => false);
  if (!answered) {
    throw new Error(`The Signalbox API is not running: ${api} did not answer. Start it first (in ../Api: docker compose up -d, then dotnet run --project Signalbox.Api).`);
  }
}
