import { TestBed } from '@angular/core/testing';
import { OpenFeature } from '@openfeature/web-sdk';
import type { Provider } from '@openfeature/web-sdk';
import { describe, expect, it, vi } from 'vitest';
import { Page } from '../testing/page';
import { demoFlags, demoFlagsFailingOnContextChange, OutageProvider } from '../testing/test-providers';
import { App } from './app';
import { toContext } from './to-context';
import { DemoUsers } from './users';

async function renderWith(provider: Provider, userKey = 'user-alice'): Promise<Page> {
  const first = DemoUsers.find((user) => user.key === userKey);
  if (first === undefined) {
    throw new Error('No such demo user');
  }

  await OpenFeature.setProviderAndWait(provider, toContext(first)).catch(() => undefined);
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  return new Page(fixture);
}

describe('App', () => {
  it('App_withAlice_shouldShowClassicCheckoutAndDefaultBanner', async () => {
    // Act
    const page = await renderWith(demoFlags());

    // Assert
    expect(page.select('User').value).toBe('user-alice');
    expect(page.heading('Classic checkout')).not.toBeNull();
    expect(page.hasText('Welcome, UK visitors')).toBe(true);
    expect(page.heading('Beta dashboard')).toBeNull();
    expect(page.status()).toBe("Live: changes show as soon as they're saved.");
  });

  it('App_pickBob_shouldShowNewCheckout', async () => {
    // Arrange
    const page = await renderWith(demoFlags());

    // Act
    page.choose('User', 'user-bob');

    // Assert
    await vi.waitFor(() => { expect(page.heading('New checkout')).not.toBeNull(); });
    expect(page.hasText('Welcome to Signalbox')).toBe(true);
    expect(page.flagValue('new-checkout')).toBe('true');
  });

  it('App_pickChen_shouldShowBetaDashboard', async () => {
    // Arrange
    const page = await renderWith(demoFlags());

    // Act
    page.choose('User', 'user-chen');

    // Assert
    await vi.waitFor(() => { expect(page.heading('Beta dashboard')).not.toBeNull(); });
    expect(page.heading('Classic checkout')).not.toBeNull();
  });

  it('App_pickUserWhileUnavailable_shouldNotKeepPreviousUsersValues', async () => {
    // Arrange
    const page = await renderWith(demoFlagsFailingOnContextChange(), 'user-bob');
    expect(page.heading('New checkout')).not.toBeNull();

    // Act
    page.choose('User', 'user-hana');

    // Assert
    await vi.waitFor(() => { expect(page.status()).toBe('Flags unavailable: showing the defaults in code.'); });
    await vi.waitFor(() => { expect(page.heading('Classic checkout')).not.toBeNull(); });
  });

  it('App_withFlagMissing_shouldShowCodeDefault', async () => {
    // Act
    const page = await renderWith(demoFlags({ withoutBannerText: true }));

    // Assert
    expect(page.hasText('Welcome')).toBe(true);
    expect(page.heading('Classic checkout')).not.toBeNull();
  });

  it('ProviderStatusLine_onStale_shouldSayShowingLastValues', async () => {
    // Arrange
    const provider = new OutageProvider(false);
    const page = await renderWith(provider);

    // Act
    provider.goStale();

    // Assert
    await vi.waitFor(() => { expect(page.status()).toBe('Signalbox is unreachable: showing the last values this browser saw.'); });
  });

  it('ProviderStatusLine_onError_shouldSayDefaults', async () => {
    // Act
    const page = await renderWith(new OutageProvider(true));

    // Assert
    await vi.waitFor(() => { expect(page.status()).toBe('Flags unavailable: showing the defaults in code.'); });
    expect(page.heading('Classic checkout')).not.toBeNull();
  });
});
