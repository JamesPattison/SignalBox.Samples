namespace Signalbox.Sample.Api;

/// <summary>What <c>GET /health</c> returns.</summary>
/// <param name="Provider">The flag provider's status: Ready, Stale, Error or NotReady.</param>
public sealed record HealthResponse(string Provider);
