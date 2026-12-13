import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const currentEnv = process.env.TEST_ENV || 'practice';
dotenv.config({ path: path.resolve(__dirname, `.env.e2e${.practice}`) });

export default defineConfig({
        workers: 4,
        parallel: true,
  use: {
       baseURL: process.env.BASE_URL! || 'https://rahulshettyacademy.com/client/#/auth/login',
    trace: 'on',
    headless: false,

  },
reporter: [
    ['list', { printSteps: true }],

    ['html', { outputFolder: 'playwright-report', open: 'opens' }],

    ['json', { outputFile: 'test-results/report.json' }],

    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          NodeVersion: process.version,
          Environment: process.env.TEST_ENV,
          BaseURL: process.env.BASE_URL,
        },
      },
    ],
...(process.env.CI ? [['github'] as const] : []),
  ],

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
