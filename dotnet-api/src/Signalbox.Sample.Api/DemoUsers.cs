namespace Signalbox.Sample.Api;

/// <summary>The same four invented users as the web samples (duplicated on purpose: each sample is a complete example).</summary>
internal static class DemoUsers
{
    /// <summary>The demo users by key.</summary>
    public static IReadOnlyDictionary<string, DemoUser> ByKey { get; } = new[]
    {
        new DemoUser("user-alice", "Alice", "GB", "pro"),
        new DemoUser("user-bob", "Bob", "US", "free"),
        new DemoUser("user-chen", "Chen", "DE", "beta"),
        new DemoUser("user-hana", "Hana", "FR", "free"),
    }.ToDictionary(user => user.Key, StringComparer.Ordinal);
}
