const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { PimPage } = require('../../pages/PimPage');
const { credentials } = require('../../test-data/orangehrm.credentials');
const { uniqueName } = require('../../utils/testHelpers');

test.describe('Core/PIM - PIM Employee Management', () => {
  test('POSITIVE - [P0] Add employee happy path', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(credentials.username, credentials.password);
    await new DashboardPage(page).assertLoaded();

    const pim = new PimPage(page);
    await pim.open();
    await pim.openAddEmployee();

    const firstName = uniqueName('AutoFirst');
    const lastName = uniqueName('AutoLast');
    await pim.fillRequiredEmployee(firstName, lastName);
    await pim.setEmployeeId(String(Date.now()).slice(-8));
    await pim.save();
    await expect(page.getByText(/Successfully Saved|Personal Details/i).first()).toBeVisible();

    await pim.openEmployeeList();
    await pim.searchEmployee(`${firstName} ${lastName}`);
    await expect(page.getByText(firstName, { exact: false }).first()).toBeVisible();
  });
});

