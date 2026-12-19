import { OpenFeatureProvider } from '@openfeature/react-sdk';
import { OpenFeature } from '@openfeature/web-sdk';
import type { Provider } from '@openfeature/web-sdk';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { toContext } from '../src/toContext';
import { DemoUsers } from '../src/users';
import { demoFlags, demoFlagsFailingOnContextChange, OutageProvider } from './testProviders';

async function renderWith(provider: Provider, userKey = 'user-alice'): Promise<ReturnType<typeof userEvent.setup>> {
  const first = DemoUsers.find((user) => user.key === userKey);
  if (first === undefined) {
    throw new Error('No such demo user');
  }

  await OpenFeature.setProviderAndWait(provider, toContext(first)).catch(() => undefined);
  render(<OpenFeatureProvider><App /></OpenFeatureProvider>);
  return userEvent.setup();
}

describe('App', () => {
  it('App_withAlice_shouldShowClassicCheckoutAndDefaultBanner', async () => {
    // Act
    await renderWith(demoFlags());

    // Assert
    expect(screen.getByRole('combobox', { name: 'User' })).toHaveValue('user-alice');
    expect(screen.getByRole('heading', { name: 'Classic checkout' })).toBeInTheDocument();
    expect(screen.getByText('Welcome, UK visitors')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Beta dashboard' })).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent("Live: changes show as soon as they're saved.");
  });

  it('App_pickBob_shouldShowNewCheckout', async () => {
    // Arrange
    const user = await renderWith(demoFlags());

    // Act
    await user.selectOptions(screen.getByRole('combobox', { name: 'User' }), 'user-bob');

    // Assert
    expect(await screen.findByRole('heading', { name: 'New checkout' })).toBeInTheDocument();
    expect(screen.getByText('Welcome to Signalbox')).toBeInTheDocument();
    const values = screen.getByRole('region', { name: 'Flag values' });
    expect(within(values).getByText('new-checkout').nextSibling).toHaveTextContent('true');
  });

  it('App_pickChen_shouldShowBetaDashboard', async () => {
    // Arrange
    const user = await renderWith(demoFlags());

    // Act
    await user.selectOptions(screen.getByRole('combobox', { name: 'User' }), 'user-chen');

    // Assert
    expect(await screen.findByRole('heading', { name: 'Beta dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Classic checkout' })).toBeInTheDocument();
  });

  it('App_pickUserWhileUnavailable_shouldNotKeepPreviousUsersValues', async () => {
    // Arrange
    const user = await renderWith(demoFlagsFailingOnContextChange(), 'user-bob');
    expect(screen.getByRole('heading', { name: 'New checkout' })).toBeInTheDocument();

    // Act
    await user.selectOptions(screen.getByRole('combobox', { name: 'User' }), 'user-hana');

    // Assert
    expect(await screen.findByText('Flags unavailable: showing the defaults in code.')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Classic checkout' })).toBeInTheDocument();
  });

  it('App_withFlagMissing_shouldShowCodeDefault', async () => {
    // Act
    await renderWith(demoFlags({ withoutBannerText: true }));

    // Assert
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Classic checkout' })).toBeInTheDocument();
  });

  it('ProviderStatusLine_onStale_shouldSayShowingLastValues', async () => {
    // Arrange
    const provider = new OutageProvider(false);
    await renderWith(provider);

    // Act
    provider.goStale();

    // Assert
    expect(await screen.findByText('Signalbox is unreachable: showing the last values this browser saw.')).toBeInTheDocument();
  });

  it('ProviderStatusLine_onError_shouldSayDefaults', async () => {
    // Act
    await renderWith(new OutageProvider(true));

    // Assert
    expect(await screen.findByRole('status')).toHaveTextContent('Flags unavailable: showing the defaults in code.');
    expect(screen.getByRole('heading', { name: 'Classic checkout' })).toBeInTheDocument();
  });
});
