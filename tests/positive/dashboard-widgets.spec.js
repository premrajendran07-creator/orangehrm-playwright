const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - Global Navigation and Dashboard', () => {
  test('POSITIVE - [P1] Dashboard widgets and reload', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);

    const dashboard = new DashboardPage(page);
    await dashboard.assertLoaded();
    await expect(page.getByText('Time at Work', { exact: true })).toBeVisible();
    await expect(page.getByText('Quick Launch', { exact: true })).toBeVisible();
    await expect(page.getByText('Employee Distribution by Sub Unit', { exact: true })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await dashboard.assertLoaded();
  });
});

