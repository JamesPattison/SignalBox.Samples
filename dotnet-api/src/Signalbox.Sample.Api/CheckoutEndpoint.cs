using OpenFeature;
using OpenFeature.Model;

namespace Signalbox.Sample.Api;

/// <summary>Reads the user's flags through OpenFeature. Nothing here knows which provider serves them.</summary>
internal static class CheckoutEndpoint
{
    public static async Task<IResult> GetAsync(string userKey, IFeatureClient flags)
    {
        if (!DemoUsers.ByKey.TryGetValue(userKey, out var user))
        {
            return Results.NotFound();
        }

        var context = EvaluationContext.Builder()
            .SetTargetingKey(user.Key)
            .Set("name", user.Name)
            .Set("country", user.Country)
            .Set("plan", user.Plan)
            .Build();
        var newCheckout = await flags.GetBooleanValueAsync("new-checkout", false, context);
        var banner = await flags.GetStringValueAsync("banner-text", "Welcome", context);
        return Results.Ok(new CheckoutResponse(user.Key, newCheckout ? "new" : "classic", banner));
    }
}
