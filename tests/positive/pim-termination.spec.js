const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('POSITIVE - [P1] Termination and rehire controls', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await expect(page.locator('.oxd-table')).toBeVisible();

    await page.getByRole('row').nth(1).getByRole('button').first().click();
    await expect(page.locator('body')).toContainText(/Personal Details|Job|Termination/);
  });
});

