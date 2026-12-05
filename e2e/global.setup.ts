import { test as setup } from '@playwright/test';
import * as path from 'path';
import { performLogin } from './auth.setup'; // import the helper method above

const userAuthFile = path.resolve(__dirname, '../playwright/.auth/user.json');
const adminAuthFile = path.resolve(__dirname, '../playwright/.auth/admin.json');

// Runner 1: Generates user.json
setup('authenticate standard user', async ({ page }) => {
    await performLogin(
        page,
        process.env.EMAIL_ID!,
        process.env.PASSWORD!,
        process.env.BASE_URL!,
        userAuthFile
    );
});

// Runner 2: Generates admin.json
setup('authenticate admin user', async ({ page }) => {
    await performLogin(
        page,
        process.env.ADMIN_EMAIL!,
        process.env.ADMIN_PASSWORD!,
        process.env.baseUrl!,
        adminAuthFile
    );
});
