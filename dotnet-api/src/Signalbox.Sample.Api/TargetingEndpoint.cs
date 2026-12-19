using System.Globalization;
using OpenFeature;
using OpenFeature.Model;

namespace Signalbox.Sample.Api;

/// <summary>
/// Shows targeting at work: the context built for a user and, for each Demo flag, the value, variant and reason.
/// <c>?country=</c> and <c>?plan=</c> replace the user's own values, so a rule can be made to match without changing users.
/// </summary>
internal static class TargetingEndpoint
{
    public static async Task<IResult> GetAsync(string userKey, string? country, string? plan, IFeatureClient flags)
    {
        if (!DemoUsers.ByKey.TryGetValue(userKey, out var user))
        {
            return Results.NotFound();
        }

        var context = DemoContext.For(user, country, plan);
        FlagExplanation[] results =
        [
            Explain(await flags.GetBooleanDetailsAsync("new-checkout", false, context)),
            Explain(await flags.GetStringDetailsAsync("banner-text", "Welcome", context)),
            Explain(await flags.GetBooleanDetailsAsync("beta-dashboard", false, context)),
        ];
        return Results.Ok(new TargetingResponse(user.Key, Describe(context), results));
    }

    private static FlagExplanation Explain<T>(FlagEvaluationDetails<T> details) =>
        new(details.FlagKey, FormatValue(details.Value), details.Variant, details.Reason);

    private static string FormatValue<T>(T value) => value switch
    {
        bool flag => flag ? "true" : "false",
        _ => Convert.ToString(value, CultureInfo.InvariantCulture) ?? string.Empty,
    };

    private static Dictionary<string, string> Describe(EvaluationContext context)
    {
        var attributes = new Dictionary<string, string>(StringComparer.Ordinal) { ["targetingKey"] = context.TargetingKey ?? string.Empty };
        foreach (var (name, value) in context.AsDictionary())
        {
            attributes[name] = value.AsString ?? string.Empty;
        }

        return attributes;
    }
}
