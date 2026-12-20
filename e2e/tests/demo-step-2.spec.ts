import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const SampleApps = ['http://localhost:5174', 'http://localhost:4200'];
const AdminFlags = 'http://localhost:5173/c/demo/p/demo/e/dev/flags';

/** Opens a sample app with Bob picked: he is in the 25% rollout, so he sees the new checkout. */
async function openAsBob(page: Page, url: string): Promise<void> {
  await page.goto(url);
  await page.getByLabel('User').selectOption('user-bob');
  await expect(page.getByRole('heading', { name: 'New checkout' })).toBeVisible();
}

/** Counts the page's main-frame navigations from now on, so the test can prove the update needed no reload. */
function countNavigations(page: Page): () => number {
  let count = 0;
  page.on('framenavigated', (frame) => { if (frame === page.mainFrame()) { count += 1; } });
  return () => count;
}

/** Opens the admin's Demo flags; the admin sends a signed-out visitor to the development picker, where Ava signs in and comes back. */
async function signInToAdmin(page: Page): Promise<void> {
  await page.goto(AdminFlags);
  await page.getByRole('button', { name: /Ava Owner/ }).click();
  await expect(page).toHaveURL(AdminFlags);
}

test('demoStep2_turnOffNewCheckout_shouldUpdateBothAppsWithin3s', async ({ context }) => {
  // Arrange
  const apps = await Promise.all(SampleApps.map(async (url) => {
    const page = await context.newPage();
    await openAsBob(page, url);
    return { page, navigations: countNavigations(page) };
  }));
  const admin = await context.newPage();
  await signInToAdmin(admin);

  try {
    // Act
    await admin.getByRole('switch', { name: 'new-checkout is on' }).click();

    // Assert
    await Promise.all(apps.map(({ page }) => expect(page.getByRole('heading', { name: 'Classic checkout' })).toBeVisible({ timeout: 3_000 })));
    expect(apps.map(({ navigations }) => navigations())).toEqual([0, 0]);
  } finally {
    const off = admin.getByRole('switch', { name: 'new-checkout is off' });
    if (await off.isVisible()) {
      await off.click();
    }
    await expect(admin.getByRole('switch', { name: 'new-checkout is on' })).toBeVisible();
  }
});
