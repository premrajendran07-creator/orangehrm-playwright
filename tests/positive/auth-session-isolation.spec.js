const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test('POSITIVE - [P1] Reusable login setup and context isolation', async ({ page, browser }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const isolatedContext = await browser.newContext();
    const isolatedPage = await isolatedContext.newPage();
    await isolatedPage.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });
    await expect(isolatedPage.getByPlaceholder('Username')).toBeVisible();
    await expect(isolatedPage.getByRole('heading', { name: 'Dashboard' })).toHaveCount(0);
    await isolatedContext.close();
});

