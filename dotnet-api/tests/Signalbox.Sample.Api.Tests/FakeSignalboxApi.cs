using System.Net;
using System.Net.Http.Headers;
using System.Text.Json.Nodes;

namespace Signalbox.Sample.Api.Tests;

/// <summary>
/// Stands in for the Signalbox API's <c>/sdk/v1/snapshot</c> and <c>/sdk/v1/usage</c>: serves the Demo snapshot captured from the real API
/// until a test changes it, or fails every request while <see cref="Down"/> is set.
/// </summary>
internal sealed class FakeSignalboxApi : HttpMessageHandler
{
    /// <summary>The captured snapshot's version.</summary>
    public const long DemoVersion = 57;

    private static readonly byte[] DemoSnapshot = File.ReadAllBytes(Path.Combine(AppContext.BaseDirectory, "fixtures", "sdk-snapshot.json"));

    private volatile byte[] _body = DemoSnapshot;
    private long _version = DemoVersion;
    private readonly System.Collections.Concurrent.ConcurrentQueue<string> _usageReports = new();

    /// <summary>The body of every usage report (<c>POST /sdk/v1/usage</c>) received, in order.</summary>
    public IReadOnlyList<string> UsageReports => [.. _usageReports];

    /// <summary>Whether the API is unreachable.</summary>
    public bool Down { get; set; }

    /// <summary>From now on, serves the Demo snapshot with new-checkout switched off, as after an admin save.</summary>
    public void TurnCheckoutOff()
    {
        var root = JsonNode.Parse(DemoSnapshot)!.AsObject();
        var checkout = root["flags"]!["new-checkout"]!.AsObject();
        checkout["on"] = false;
        checkout["version"] = checkout["version"]!.GetValue<long>() + 1;
        root["version"] = DemoVersion + 1;
        Interlocked.Exchange(ref _version, DemoVersion + 1);
        _body = System.Text.Encoding.UTF8.GetBytes(root.ToJsonString());
    }

    /// <summary>From now on, serves the Demo snapshot with demo step 4's rule on banner-text: country is one of GB serves the UK banner.</summary>
    public void AddUkBannerRule() => Publish(root =>
    {
        var banner = root["flags"]!["banner-text"]!.AsObject();
        banner["rules"] = JsonNode.Parse("""[{"id":"uk","clauses":[{"attribute":"country","op":"in","values":["GB"],"negate":false}],"serve":{"variation":1,"rollout":null}}]""");
        banner["version"] = banner["version"]!.GetValue<long>() + 1;
    });

    private void Publish(Action<JsonObject> change)
    {
        var root = JsonNode.Parse(DemoSnapshot)!.AsObject();
        change(root);
        root["version"] = DemoVersion + 1;
        Interlocked.Exchange(ref _version, DemoVersion + 1);
        _body = System.Text.Encoding.UTF8.GetBytes(root.ToJsonString());
    }

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
    {
        if (Down)
        {
            throw new HttpRequestException("Connection refused (fake).");
        }

        if (request.RequestUri!.AbsolutePath == "/sdk/v1/usage")
        {
            _usageReports.Enqueue(request.Content!.ReadAsStringAsync(cancellationToken).GetAwaiter().GetResult());
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.Accepted));
        }

        var version = Interlocked.Read(ref _version);
        if (request.Headers.IfNoneMatch.ToString() == $"W/\"{version}\"")
        {
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.NotModified));
        }

        var response = new HttpResponseMessage(HttpStatusCode.OK) { Content = new ByteArrayContent(_body) };
        response.Content.Headers.ContentType = new MediaTypeHeaderValue("application/json");
        response.Headers.ETag = new EntityTagHeaderValue($"\"{version}\"", isWeak: true);
        return Task.FromResult(response);
    }
}
