import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env.e2e') });
export default defineConfig({
  reporter: [
    ['html', { open: process.env.CI ? 'never' : 'always' }],
    ['json', { outputFile: 'playwright/report.json' }],
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
       baseURL: process.env.BASE_URL,
    trace: 'on',
  },

  projects: [
    // Global setup block: Runs both user and admin auth blocks in one go
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    // Main tests using standard user state
    {
      name: 'standard-user-tests',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/user.json',
      },
      testMatch: /.*\.spec\.ts/,
    },
    {
      name: 'admin-tests',
      dependencies: ['setup'],
      use: {
        storageState: 'playwright/.auth/admin.json',
      },
      testMatch: /.*\.spec\.ts/,
    },
  ],
});
