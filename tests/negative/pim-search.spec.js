const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('NEGATIVE - [P1] Employee search no-result and special-character handling', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await pim.searchEmployee('ZZZ No Employee 000');
    await expect(page.getByText(/No Records Found|No Employees/i).first()).toBeVisible();

    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.locator('.oxd-table')).toBeVisible();

    await pim.searchEmployee('x";--<script>');
    await expect(page.locator('body')).not.toContainText('<script>');
  });
});

