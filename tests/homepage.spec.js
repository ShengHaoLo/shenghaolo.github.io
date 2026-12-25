const { test, expect } = require('@playwright/test');

test('homepage renders its portfolio sections and metadata', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('head title')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1, name: /Sheng-Hao/ })).toBeVisible();
  for (const label of ['About', 'What I work across', 'Experience areas', 'Areas of practice', 'Get in touch']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
  await expect(page.getByText('Training Specialist at TSMC')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore selected work/ })).toHaveAttribute('href', /\/work\//);
});

test('homepage section anchors and primary navigation are valid', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  for (const id of ['about', 'experience', 'projects', 'capabilities', 'contact']) {
    await expect(page.locator(`#${id}`), `expected section #${id}`).toHaveCount(1);
  }
  for (const id of ['about', 'experience', 'capabilities', 'contact']) {
    const hasLink = await page.locator('a').evaluateAll((links, sectionId) =>
      links.some(link => new URL(link.href).hash === `#${sectionId}`), id
    );
    expect(hasLink, `expected a link to #${id}`).toBe(true);
  }
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' })).toHaveAttribute('href', /\/work\//);
});

test('selected work page includes verified project, research and exhibition sections', async ({ page }) => {
  await page.goto('/work/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1, name: /Selected Work/ })).toBeVisible();
  for (const label of ['Products & engineering', 'Publication', 'Independent practice', 'Civic & community work', 'Exhibitions & creative work', 'Education']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
  for (const item of ['IME-TW', 'GisneyLand', 'bPM', 'J-TOUR', '摸無路工作室', '還我安全聯大路', '版本不相容', '[DEMO] 說話']) {
    await expect(page.getByText(item, { exact: false }).first()).toBeVisible();
  }
  await expect(page.getByRole('link', { name: /Read the journal article/ })).toHaveAttribute('href', 'https://doi.org/10.1155/jfq/8812946');
  await expect(page.getByRole('link', { name: /Facebook exhibition record/ })).toHaveAttribute('href', /facebook\.com/);
});

test('page has no horizontal overflow at the current viewport', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test('selected work page has no horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/work/', { waitUntil: 'domcontentloaded' });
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



async function expectPortfolioStylesheet(page, path) {
  const stylesheetResponse = page.waitForResponse(response =>
    response.url().includes('/assets/css/style.css')
  );

  await page.goto(path, { waitUntil: 'load' });

  const response = await stylesheetResponse;
  expect(response.status(), 'the browser stylesheet request should succeed').toBe(200);
  expect(response.headers()['content-type'] || '').toContain('text/css');
  const responseCss = await response.text();

  const stylesheetState = await page.locator('link[rel="stylesheet"]').evaluate(link => ({
    href: link.href,
    loaded: Boolean(link.sheet),
    ruleCount: link.sheet ? link.sheet.cssRules.length : 0
  }));

  expect(stylesheetState.loaded, `stylesheet should be attached: ${stylesheetState.href}`).toBe(true);
  expect(stylesheetState.ruleCount, `stylesheet should contain parsed rules: ${stylesheetState.href}`).toBeGreaterThan(0);
  const appliedStyles = await page.evaluate(() => {
    const link = document.querySelector('link[rel="stylesheet"]');
    const rules = link?.sheet ? Array.from(link.sheet.cssRules).map(rule => rule.cssText) : [];
    const allSheets = Array.from(document.styleSheets).map(sheet => ({ href: sheet.href, disabled: sheet.disabled, rules: sheet.cssRules.length }));
    return {
      href: link?.href,
      media: link?.media,
      disabled: link?.disabled,
      sheetHref: link?.sheet?.href,
      ruleCount: rules.length,
      firstRules: rules.slice(0, 12),
      bodyRules: rules.filter(rule => /body\\s*\\{/.test(rule)),
      allSheets,
      rootBackgroundVariable: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      headerDisplay: getComputedStyle(document.querySelector('.site-header')).display
    };
  });
  expect(responseCss, `stylesheet response prefix: ${responseCss.slice(0, 500)}`).toContain(':root');
  expect(responseCss, `stylesheet response size: ${responseCss.length}`).toContain('--bg');
  expect(appliedStyles.rootBackgroundVariable, `stylesheet diagnostics: ${JSON.stringify(appliedStyles)}`).toBe('#0b1220');
  expect(appliedStyles.bodyBackground, `stylesheet diagnostics: ${JSON.stringify(appliedStyles)}`).toBe('rgb(11, 18, 32)');
  expect(appliedStyles.headerDisplay, `stylesheet diagnostics: ${JSON.stringify(appliedStyles)}`).toBe('flex');
}

test('homepage loads and applies the portfolio stylesheet', async ({ page }) => {
  await expectPortfolioStylesheet(page, '/');
});

test('selected work page loads and applies the portfolio stylesheet', async ({ page }) => {
  await expectPortfolioStylesheet(page, '/work/');
  await expect(page.locator('.work-entry').first()).toHaveCSS('background-color', 'rgb(17, 28, 46)');
});
