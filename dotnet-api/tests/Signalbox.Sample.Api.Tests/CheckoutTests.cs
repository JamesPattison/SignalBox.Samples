using System.Net;
using System.Net.Http.Json;
using AwesomeAssertions;
using OpenFeature;
using OpenFeature.Constant;
using OpenFeature.Model;

namespace Signalbox.Sample.Api.Tests;

[TestFixture]
public sealed class CheckoutTests
{
    private SampleApiFactory _factory = null!;
    private HttpClient _client = null!;

    [SetUp]
    public void SetUp()
    {
        _factory = new SampleApiFactory();
        _client = _factory.CreateClient();
    }

    [TearDown]
    public void TearDown()
    {
        _client.Dispose();
        _factory.Dispose();
    }

    [Test]
    public async Task Checkout_ForBob_ShouldBeNew()
    {
        // Act
        var checkout = await _client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-bob");

        // Assert
        checkout.Should().Be(new CheckoutResponse("user-bob", "new", "Welcome to Signalbox"));
    }

    [Test]
    public async Task Checkout_ForAlice_ShouldBeClassic()
    {
        // Act
        var checkout = await _client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-alice");

        // Assert
        checkout!.Checkout.Should().Be("classic");
    }

    [Test]
    public async Task Checkout_ForUnknownUser_ShouldBe404()
    {
        // Act
        var response = await _client.GetAsync(new Uri("/checkout/user-nobody", UriKind.Relative));

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    [Test]
    public async Task Checkout_AfterFlagTurnedOff_ShouldBeClassic()
    {
        // Arrange
        var before = await _client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-bob");
        var changed = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        EventHandlerDelegate onChanged = _ => changed.TrySetResult();
        OpenFeature.Api.Instance.AddHandler(ProviderEventTypes.ProviderConfigurationChanged, onChanged);

        try
        {
            // Act
            _factory.Signalbox.TurnCheckoutOff();
            await changed.Task.WaitAsync(TimeSpan.FromSeconds(10));
            var after = await _client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-bob");

            // Assert
            before!.Checkout.Should().Be("new");
            after!.Checkout.Should().Be("classic");
        }
        finally
        {
            OpenFeature.Api.Instance.RemoveHandler(ProviderEventTypes.ProviderConfigurationChanged, onChanged);
        }
    }

    [Test]
    public async Task Health_ShouldReportReady()
    {
        // Act
        var health = await _client.GetFromJsonAsync<HealthResponse>("/health");

        // Assert
        health.Should().Be(new HealthResponse("Ready"));
    }
}
