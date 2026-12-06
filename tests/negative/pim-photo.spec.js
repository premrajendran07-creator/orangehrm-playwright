const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('NEGATIVE - [P2] Invalid employee photograph upload', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await pim.openAddEmployee();

    await page.locator('input[type="file"]').setInputFiles({
      name: 'invalid.txt', mimeType: 'text/plain', buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('body')).not.toContainText('Internal Server Error');
  });
});

