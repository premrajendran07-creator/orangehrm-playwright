const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test('POSITIVE - [P0] Logout and protected route protection', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);

    const dashboard = new DashboardPage(page);
    await dashboard.assertLoaded();
    await dashboard.openUserMenu();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    await expect(login.loginButton).toBeVisible();
    await page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(page).toHaveURL(/auth\/login/);
});

