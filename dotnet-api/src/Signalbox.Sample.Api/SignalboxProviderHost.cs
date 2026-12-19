using Pattisoft.Signalbox.Server;

namespace Signalbox.Sample.Api;

/// <summary>
/// The one place the sample names Signalbox: at start-up it sets the Signalbox server provider as OpenFeature's
/// provider, configured from the <c>Signalbox</c> section (<c>BaseUrl</c>, <c>ServerKey</c>, and optionally
/// <c>PollInterval</c>, <c>Streaming</c>, <c>SendUsage</c> and <c>UsageInterval</c>). If the API is down, start-up still succeeds and flags serve their defaults.
/// </summary>
internal sealed class SignalboxProviderHost(IConfiguration configuration, IHttpClientFactory httpClients) : IHostedService, IAsyncDisposable
{
    /// <summary>The named HTTP client the provider uses.</summary>
    public const string HttpClientName = "signalbox";

    private SignalboxServerProvider? _provider;

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        var section = configuration.GetSection("Signalbox");
        var serverKey = section["ServerKey"];
        if (string.IsNullOrWhiteSpace(serverKey))
        {
            throw new InvalidOperationException("Set Signalbox:ServerKey (user secrets or the SIGNALBOX__SERVERKEY environment variable). Development uses dev-server-key.");
        }

        var defaults = new SignalboxServerOptions { BaseUrl = new Uri("http://localhost:5080/"), ServerKey = serverKey };
        _provider = new SignalboxServerProvider(new SignalboxServerOptions
        {
            BaseUrl = new Uri(section["BaseUrl"] ?? defaults.BaseUrl.AbsoluteUri),
            ServerKey = serverKey,
            PollInterval = section.GetValue("PollInterval", defaults.PollInterval),
            Streaming = section.GetValue("Streaming", defaults.Streaming),
            SendUsage = section.GetValue("SendUsage", defaults.SendUsage),
            UsageInterval = section.GetValue("UsageInterval", defaults.UsageInterval),
            HttpClient = httpClients.CreateClient(HttpClientName),
        });
        await OpenFeature.Api.Instance.SetProviderAsync(_provider, cancellationToken);
    }

    public async Task StopAsync(CancellationToken cancellationToken) => await DisposeAsync();

    public async ValueTask DisposeAsync()
    {
        if (_provider is not null)
        {
            await _provider.DisposeAsync();
        }
    }
}
