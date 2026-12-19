using System.Net.Http.Json;
using AwesomeAssertions;

namespace Signalbox.Sample.Api.Tests;

[TestFixture]
public sealed class UsageTests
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
    public async Task Checkout_ShouldReportUsageToApi()
    {
        // Arrange
        await _client.GetFromJsonAsync<CheckoutResponse>("/checkout/user-bob");

        // Act
        var deadline = DateTime.UtcNow.AddSeconds(10);
        while (_factory.Signalbox.UsageReports.Count == 0 && DateTime.UtcNow < deadline)
        {
            await Task.Delay(50);
        }

        // Assert
        _factory.Signalbox.UsageReports.Should().Contain(report => report.Contains("\"new-checkout\"", StringComparison.Ordinal));
    }
}
