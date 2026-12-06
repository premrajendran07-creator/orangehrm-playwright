const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - Global Navigation and Dashboard', () => {
  test('POSITIVE - [P2] Dashboard navigation resilience', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);

    await page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(page).toHaveURL(/pim/);

    await page.goto('/web/index.php/dashboard/index');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });
});

