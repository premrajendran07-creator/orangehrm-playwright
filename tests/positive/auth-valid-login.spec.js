const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test('POSITIVE - [P0] Valid login and protected navigation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.username).toBeVisible();
    await expect(login.password).toBeVisible();

    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    await page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(page).toHaveURL(/pim/);
    await page.reload();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
});

