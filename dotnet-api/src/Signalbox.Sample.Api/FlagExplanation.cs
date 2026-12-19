namespace Signalbox.Sample.Api;

/// <summary>One flag's result for a context, and why.</summary>
/// <param name="Flag">The flag key.</param>
/// <param name="Value">The value served, as text (<c>true</c>, <c>false</c>, or the string).</param>
/// <param name="Variant">The variation served: its position in the flag's variation list (<c>"0"</c>, <c>"1"</c>).</param>
/// <param name="Reason">Why: <c>RULE_MATCH</c>, <c>TARGET_MATCH</c>, <c>FALLTHROUGH</c>, <c>OFF</c>, <c>PREREQUISITE_FAILED</c>, or <c>DEFAULT</c>/<c>ERROR</c> when Signalbox isn't available.</param>
public sealed record FlagExplanation(string Flag, string Value, string? Variant, string? Reason);
