const { expect } = require('@playwright/test');

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
  }

  async assertLoaded() {
    await expect(this.dashboardHeading).toBeVisible();
  }

  async openModule(name) {
    await this.page.getByRole('link', { name, exact: true }).click();
  }

  async openUserMenu() {
    await this.page.locator('.oxd-userdropdown-name').click();
  }
}

module.exports = { DashboardPage };
