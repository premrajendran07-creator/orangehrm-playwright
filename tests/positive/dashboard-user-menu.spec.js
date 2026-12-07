const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - Global Navigation and Dashboard', () => {
  test('POSITIVE - [P1] User menu actions', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);

    const dashboard = new DashboardPage(page);
    await dashboard.assertLoaded();
    await dashboard.openUserMenu();

    await page.getByRole('menuitem', { name: 'About' }).click();
    await expect(page.getByRole('dialog').getByText(/OrangeHRM OS 5\.9\.1/i)).toBeVisible();
    await page.keyboard.press('Escape');
  });
});

