using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace Signalbox.Sample.Api.Tests;

/// <summary>The sample, pointed at <see cref="FakeSignalboxApi"/>, polling every second with streaming off.</summary>
internal sealed class SampleApiFactory : WebApplicationFactory<Program>
{
    /// <summary>The fake Signalbox API the sample talks to.</summary>
    public FakeSignalboxApi Signalbox { get; } = new();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.UseSetting("Signalbox:BaseUrl", "http://signalbox.test/");
        builder.UseSetting("Signalbox:ServerKey", "sbs_sample-test-key-not-real");
        builder.UseSetting("Signalbox:PollInterval", "00:00:01");
        builder.UseSetting("Signalbox:Streaming", "false");
        builder.UseSetting("Signalbox:UsageInterval", "00:00:01");
        builder.ConfigureServices(services =>
            services.AddHttpClient(SignalboxProviderHost.HttpClientName).ConfigurePrimaryHttpMessageHandler(() => Signalbox));
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        if (disposing)
        {
            Signalbox.Dispose();
        }
    }
}
