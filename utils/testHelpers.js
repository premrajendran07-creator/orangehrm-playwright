const { expect } = require('@playwright/test');

function uniqueName(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

async function assertNoPageError(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.waitForLoadState('domcontentloaded');
  expect(errors).toEqual([]);
}

module.exports = { uniqueName, assertNoPageError };
