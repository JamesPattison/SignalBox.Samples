using System.Net;
using System.Net.Http.Json;
using AwesomeAssertions;
using NUnit.Framework;

namespace Signalbox.Sample.Api.Tests;

[TestFixture]
public sealed class TargetingTests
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
    public async Task Targeting_ForChen_ShouldMatchTheBetaSegmentRule()
    {
        // Act
        var targeting = await GetAsync("/targeting/user-chen");

        // Assert
        Flag(targeting, "beta-dashboard").Should().Be(new FlagExplanation("beta-dashboard", "true", "0", "RULE_MATCH"));
    }

    [Test]
    public async Task Targeting_ForBob_ShouldFallThroughOnTheBetaDashboard()
    {
        // Act
        var targeting = await GetAsync("/targeting/user-bob");

        // Assert
        Flag(targeting, "beta-dashboard").Should().Be(new FlagExplanation("beta-dashboard", "false", "1", "FALLTHROUGH"));
    }

    [Test]
    public async Task Targeting_ForBob_ShouldReportTheRolloutAsFallthrough()
    {
        // Act
        var targeting = await GetAsync("/targeting/user-bob");

        // Assert
        Flag(targeting, "new-checkout").Should().Be(new FlagExplanation("new-checkout", "true", "0", "FALLTHROUGH"));
    }

    [Test]
    public async Task Targeting_WithTheGbRule_ShouldGiveAliceTheUkBanner()
    {
        // Arrange
        _factory.Signalbox.AddUkBannerRule();
        await WaitForBannerRuleAsync();

        // Act
        var alice = await GetAsync("/targeting/user-alice");
        var bob = await GetAsync("/targeting/user-bob");

        // Assert
        Flag(alice, "banner-text").Should().Be(new FlagExplanation("banner-text", "Welcome, UK visitors", "1", "RULE_MATCH"));
        Flag(bob, "banner-text").Should().Be(new FlagExplanation("banner-text", "Welcome to Signalbox", "0", "FALLTHROUGH"));
    }

    [Test]
    public async Task Targeting_WithTheGbRuleAndACountryOverride_ShouldGiveBobTheUkBanner()
    {
        // Arrange
        _factory.Signalbox.AddUkBannerRule();
        await WaitForBannerRuleAsync();

        // Act
        var bob = await GetAsync("/targeting/user-bob?country=GB");

        // Assert
        Flag(bob, "banner-text").Value.Should().Be("Welcome, UK visitors");
    }

    [Test]
    public async Task Targeting_WithOverrides_ShouldShowTheContextItEvaluated()
    {
        // Act
        var targeting = await GetAsync("/targeting/user-bob?country=GB&plan=pro");

        // Assert
        targeting.Context.Should().BeEquivalentTo(new Dictionary<string, string>
        {
            ["targetingKey"] = "user-bob",
            ["name"] = "Bob",
            ["country"] = "GB",
            ["plan"] = "pro",
        });
    }

    [Test]
    public async Task Targeting_ForUnknownUser_ShouldBe404()
    {
        // Act
        var response = await _client.GetAsync(new Uri("/targeting/user-nobody", UriKind.Relative));

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    private static FlagExplanation Flag(TargetingResponse targeting, string key) =>
        targeting.Flags.Single(flag => flag.Flag == key);

    private async Task<TargetingResponse> GetAsync(string path) =>
        (await _client.GetFromJsonAsync<TargetingResponse>(path))!;

    /// <summary>Polls until the sample's provider has picked up the rule (it polls the fake API every second).</summary>
    private async Task WaitForBannerRuleAsync()
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(10));
        while (Flag(await GetAsync("/targeting/user-alice"), "banner-text").Reason != "RULE_MATCH")
        {
            await Task.Delay(100, timeout.Token);
        }
    }
}
