using OpenFeature.Model;

namespace Signalbox.Sample.Api;

/// <summary>
/// Builds the OpenFeature evaluation context for a demo user: the targeting key plus the attributes rules can target.
/// The context stays in this process: the provider evaluates locally and never sends it to Signalbox.
/// </summary>
internal static class DemoContext
{
    /// <summary>The user's context, with <paramref name="country"/> or <paramref name="plan"/> replacing the user's own when given.</summary>
    public static EvaluationContext For(DemoUser user, string? country = null, string? plan = null) =>
        EvaluationContext.Builder()
            .SetTargetingKey(user.Key)
            .Set("name", user.Name)
            .Set("country", string.IsNullOrWhiteSpace(country) ? user.Country : country)
            .Set("plan", string.IsNullOrWhiteSpace(plan) ? user.Plan : plan)
            .Build();
}
