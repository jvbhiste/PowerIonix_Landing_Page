import { defineConfig, devices } from '@playwright/test';

// In the Replit dev environment the battery-company workflow owns the PORT env
// var; fall back to 5173 so a webServer can be started in a clean environment.
const port = process.env.PORT ?? '5173';

// Playwright navigates via the Replit proxy when REPLIT_DEV_DOMAIN is set
// (app is at the root preview path /). Fall back to direct localhost otherwise.
const baseURL = process.env.REPLIT_DEV_DOMAIN
  ? `https://${process.env.REPLIT_DEV_DOMAIN}`
  : `http://localhost:${port}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',

  // Start the dev server automatically in a clean environment; reuse the
  // workflow-managed server when it is already running (reuseExistingServer).
  webServer: {
    command: `PORT=${port} BASE_PATH=/ pnpm run dev`,
    url: `http://localhost:${port}`,
    reuseExistingServer: true,
    timeout: 60_000,
  },

  use: {
    baseURL,
    trace: 'retain-on-failure',
    // Use the Replit-provided Chromium binary when available.
    launchOptions: {
      executablePath: process.env.REPLIT_PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
