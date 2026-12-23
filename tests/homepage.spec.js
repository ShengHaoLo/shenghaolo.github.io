const { test, expect } = require('@playwright/test');

test('homepage renders its portfolio sections and metadata', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Sheng-Hao/);
  await expect(page.getByRole('heading', { level: 1, name: /Sheng-Hao/ })).toBeVisible();
  for (const label of ['About', 'Projects', 'Areas of practice', 'Get in touch']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
});

test('navigation links target existing sections', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  for (const id of ['about', 'projects', 'capabilities', 'contact']) {
    await expect(page.locator(`a[href$="#${id}"]`).first()).toHaveAttribute('href', new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('page has no horizontal overflow at the current viewport', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test('skip link is available to keyboard users', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const skipLink = page.locator('.skip-link');
  await expect(skipLink).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
});

test('page has no horizontal overflow on a narrow 320px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});
