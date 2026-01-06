import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  timeout: 30000,

  use: {
    headless: false,
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 20000,
    viewport: null,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--start-maximized'],
          defaultViewport: null,  // ensure full screen
        },
      },
    },
  ],
});
