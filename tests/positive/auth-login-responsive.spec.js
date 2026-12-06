const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

test('POSITIVE - [P2] Login keyboard and responsive behavior', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.username.focus();
    await page.keyboard.press('Tab');
    await expect(login.password).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(login.loginButton).toBeFocused();

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(login.username).toBeVisible();
    await expect(login.password).toBeVisible();
    await expect(login.loginButton).toBeVisible();
});

