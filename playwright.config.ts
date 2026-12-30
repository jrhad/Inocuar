import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  workers: 2,
  use: {
    baseURL: 'http://localhost:4340',
    headless: true,
  },
  webServer: {
    command: 'npm run preview -- --port 4340',
    url: 'http://localhost:4340',
    reuseExistingServer: true,
  },
});
