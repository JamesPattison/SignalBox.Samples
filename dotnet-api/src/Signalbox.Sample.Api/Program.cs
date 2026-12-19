using OpenFeature;
using Signalbox.Sample.Api;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHttpClient(SignalboxProviderHost.HttpClientName);
builder.Services.AddHostedService<SignalboxProviderHost>();
builder.Services.AddSingleton<IFeatureClient>(_ => OpenFeature.Api.Instance.GetClient("signalbox-sample"));

var app = builder.Build();
app.MapGet("/checkout/{userKey}", CheckoutEndpoint.GetAsync);
app.MapGet("/targeting/{userKey}", TargetingEndpoint.GetAsync);
app.MapGet("/health", (IFeatureClient flags) => new HealthResponse(flags.ProviderStatus.ToString()));
await app.RunAsync();

/// <summary>The sample's entry point; public so tests can start it with <c>WebApplicationFactory</c>.</summary>
public partial class Program;
