const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');
const { uniqueName } = require('../../utils/testHelpers');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('POSITIVE - [P1] Reusable employee lifecycle', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await pim.openAddEmployee();

    const firstName = uniqueName('Lifecycle');
    const employeeId = String(Date.now()).slice(-8);
    await pim.fillRequiredEmployee(firstName, 'Employee');
    await pim.setEmployeeId(employeeId);
    await pim.save();
    await expect(page.getByRole('heading', { name: new RegExp(firstName) })).toBeVisible();
  });
});

