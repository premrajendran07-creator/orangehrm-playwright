const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

test('NEGATIVE - [P1] Forgot password unknown-user validation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await page.getByText('Forgot your password?', { exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
    await page.getByRole('button', { name: 'Reset Password' }).click();
    await expect(page.getByText('Required').first()).toBeVisible();

    await page.getByPlaceholder('Username').fill('UnknownAutomationUser');
    await page.getByRole('button', { name: 'Reset Password' }).click();
    await expect(page.getByRole('heading', { name: 'Reset password link was not sent' })).toBeVisible();
    await expect(page.getByText('Your reset password link was not sent due to an error.')).toBeVisible();

    await login.goto();
    await expect(login.loginButton).toBeVisible();
});

