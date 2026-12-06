class PimPage {
  constructor(page) {
    this.page = page;
    this.employeeName = page.getByPlaceholder('Type for hints...').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.page.getByRole('link', { name: 'PIM', exact: true }).click();
  }

  async openEmployeeList() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
  }

  async openAddEmployee() {
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
  }

  async fillRequiredEmployee(firstName, lastName) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
  }

  async setEmployeeId(employeeId) {
    await this.page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .locator('input')
      .fill(employeeId);
  }

  async save() {
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async searchEmployee(name) {
    await this.employeeName.fill(name);
    await this.searchButton.click();
  }
}

module.exports = { PimPage };
