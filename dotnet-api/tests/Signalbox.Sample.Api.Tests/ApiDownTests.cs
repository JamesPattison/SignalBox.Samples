using System.Net.Http.Json;
using AwesomeAssertions;

namespace Signalbox.Sample.Api.Tests;

[TestFixture]
public sealed class ApiDownTests
{
    [Test]
    public async Task Checkout_WhenSignalboxIsDownAtStartup_ShouldServeDefaultsAndReportError()
    {
        // Arrange
        using var factory = new SampleApiFactory();
        factory.Signalbox.Down = true;
        using var client = factory.CreateClient();

        // Act
        var checkout = await client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-bob");
        var health = await client.GetFromJsonAsync<HealthResponse>("/health");

        // Assert
        checkout.Should().Be(new CheckoutResponse("user-bob", "classic", "Welcome"), "the sample's own defaults are served");
        health.Should().Be(new HealthResponse("Error"));
    }
}
