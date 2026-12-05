import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

//dotenv.config({ path: path.resolve(__dirname, '../.env.e2e') });
dotenv.config({ path: path.resolve(__dirname, '.env.e2e.practice') });


export default defineConfig({
  reporter: [
    ['html', { open: process.env.CI ? 'never' : 'off' }],
    ['json', { outputFile: 'playwright/report.json' }],
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
       baseURL: process.env.BASE_URL! || 'https://rahulshettyacademy.com/client/#/auth/login',
    trace: 'on',
    workers: 4,
    parallel: true,
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    // Main tests using standard user state
    {
      name: 'standard-user-tests',
      dependencies: ['setup'],
      use: {
        //storageState: 'e2e/.auth/user.json',
      },
      testMatch: /.*\.spec\.ts/,
    },
    {
      name: 'admin-tests',
      dependencies: ['setup'],
      use: {
        //storageState: 'e2e/.auth/admin.json',
      },
      testMatch: /.*\.spec\.ts/,
    },
  ],
});
