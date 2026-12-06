const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

test('NEGATIVE - [P0] Invalid credentials and required fields', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.loginButton.click();
    await expect(page.getByText('Required').first()).toBeVisible();

    await login.login('UnknownAutomationUser', 'WrongPassword123');
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(login.password).toHaveAttribute('type', 'password');
    await expect(page).toHaveURL(/auth\/login/);

    await login.username.fill('   ');
    await login.password.fill('A'.repeat(300));
    await login.loginButton.click();
    await expect(page).not.toHaveURL(/dashboard/);
});

