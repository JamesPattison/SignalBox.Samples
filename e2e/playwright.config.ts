import { defineConfig } from '@playwright/test';

/** Demo step 2 in the installed Chrome. The API must already be running; the admin UI and both apps start if they aren't. */
export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  workers: 1,
  timeout: 60_000,
  reporter: [['list']],
  use: { channel: 'chrome', headless: true, trace: 'retain-on-failure' },
  webServer: [
    { command: 'npm run dev --prefix ../../Admin', url: 'http://localhost:5173', reuseExistingServer: true, timeout: 120_000 },
    { command: 'npm run dev --prefix ../react-app', url: 'http://localhost:5174', reuseExistingServer: true, timeout: 120_000 },
    { command: 'npm start --prefix ../angular-app', url: 'http://localhost:4200', reuseExistingServer: true, timeout: 180_000 },
  ],
});
