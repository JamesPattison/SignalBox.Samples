namespace Signalbox.Sample.Api;

/// <summary>What <c>GET /checkout/{userKey}</c> returns.</summary>
/// <param name="User">The user's key.</param>
/// <param name="Checkout"><c>new</c> or <c>classic</c>, from the <c>new-checkout</c> flag.</param>
/// <param name="Banner">The <c>banner-text</c> flag.</param>
public sealed record CheckoutResponse(string User, string Checkout, string Banner);
