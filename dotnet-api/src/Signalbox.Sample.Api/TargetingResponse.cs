namespace Signalbox.Sample.Api;

/// <summary>What <c>GET /targeting/{userKey}</c> returns.</summary>
/// <param name="User">The user's key.</param>
/// <param name="Context">The evaluation context the sample built, attribute by attribute.</param>
/// <param name="Flags">Each Demo flag's result for that context.</param>
public sealed record TargetingResponse(string User, IReadOnlyDictionary<string, string> Context, IReadOnlyList<FlagExplanation> Flags);
