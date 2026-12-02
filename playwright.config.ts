import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3091';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  use: { baseURL, browserName: 'chromium', channel: process.env.PLAYWRIGHT_CHANNEL },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3091',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
