namespace Signalbox.Sample.Api;

/// <summary>An invented demo user: who they are, and why they're in the list.</summary>
/// <param name="Key">The context's targeting key.</param>
/// <param name="Name">The user's first name.</param>
/// <param name="Country">ISO country code, used by the "country is GB" rule in demo step 4.</param>
/// <param name="Plan">The user's plan.</param>
internal sealed record DemoUser(string Key, string Name, string Country, string Plan);
