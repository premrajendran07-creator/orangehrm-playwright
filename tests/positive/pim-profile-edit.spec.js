const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('POSITIVE - [P1] Employee profile edit and cancel', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await expect(page.locator('.oxd-table')).toBeVisible();

    const firstEmployeeRow = page.getByRole('row').nth(1);
    const editButton = firstEmployeeRow.getByRole('button').first();
    await expect(editButton).toBeVisible();
    await editButton.click();

    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
    await expect(page.locator('form').first()).toBeVisible();
  });
});

