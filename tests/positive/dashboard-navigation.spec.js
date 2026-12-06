const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - Global Navigation and Dashboard', () => {
  test('POSITIVE - [P0] Sidebar route coverage', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);

    await page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(page).toHaveURL(/pim/);
    await page.getByRole('link', { name: 'Leave', exact: true }).click();
    await expect(page).toHaveURL(/leave/);

    await page.goto('/web/index.php/time/viewEmployeeTimesheet');
    await expect(page.locator('body')).not.toContainText('Internal Server Error');
  });
});

