const { test, expect } = require('@playwright/test');

test('homepage renders its portfolio sections and metadata', async ({ page }) => {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response, 'homepage navigation should return a document response').not.toBeNull();
  expect(response.status(), 'homepage should return HTTP 200').toBe(200);
  await expect(page.locator('head title')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1, name: /Sheng-Hao/ })).toBeVisible();
  for (const label of ['About', 'What I work across', 'Projects in practice', 'Areas of practice', 'Get in touch']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
  await expect(page.getByText('Training Specialist at TSMC')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore selected work/ })).toHaveAttribute('href', /\/work\//);
  for (const project of ['IME-TW', 'GisneyLand', 'bPM', 'J-TOUR']) {
    await expect(page.getByRole('heading', { name: project, exact: true })).toBeVisible();
  }
  await expect(page.getByText('PROJECT DETAILS TO BE ADDED')).toHaveCount(0);
  for (const id of ['ime-tw', 'gisneyland', 'bpm', 'j-tour']) {
    await expect(page.locator(`a[href$="#${id}"]`), `homepage should link to #${id}`).toHaveCount(1);
  }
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
  for (const label of ['Research & publication', 'Entrepreneurship & creative work', 'Civic & community initiative', 'Technology & creative projects', 'Education']) {
    await expect(page.getByRole('heading', { name: label })).toBeVisible();
  }
  for (const id of ['ime-tw', 'gisneyland', 'bpm', 'j-tour']) {
    await expect(page.locator(`#${id}`), `expected project anchor #${id}`).toHaveCount(1);
  }
  for (const item of ['IME-TW', 'GisneyLand', 'bPM', 'J-TOUR', '摸無路工作室', '還我安全聯大路', '版本不相容', '[DEMO] 說話']) {
    await expect(page.getByText(item, { exact: false }).first()).toBeVisible();
  }
  for (const section of ['year-2018', 'year-2017', 'year-2016']) {
    await expect(page.locator(`#${section}`), `expected historical section #${section}`).toHaveCount(1);
  }
  const studentAssociation = page.locator('#nuu-student-association');
  await expect(studentAssociation).toContainText('15th-term');
  await expect(studentAssociation).toContainText('91 votes');
  await expect(studentAssociation.getByRole('link', { name: /Official election-results announcement/ })).toHaveAttribute('href', 'https://www.facebook.com/share/p/1Fds5SuCCh/');
  await expect(studentAssociation.getByRole('link', { name: /Additional event organized/ })).toHaveAttribute('href', 'https://www.facebook.com/share/p/1KCFtzHSUo/');
  await expect(studentAssociation).not.toContainText('U0558030');
  const community = page.locator('#community-programmes');
  await expect(community).toContainText('2017–2020');
  const cereals = page.locator('#chat-cereals');
  await expect(cereals).toContainText('五股雜量');
  await expect(cereals).toContainText('2017 to 2020');
  await expect(cereals).toContainText('each edition');
  await expect(cereals.getByRole('link', { name: /Chat Cereals archive/ })).toHaveAttribute('href', 'https://chatcereals.wordpress.com/');
  const spark = page.locator('#spark-album');
  await expect(spark).toContainText('〈星火〉');
  await expect(spark).toContainText('Co-guidance');
  await expect(spark).toContainText('共同指導');
  await expect(spark.getByRole('link', { name: /original project post/ })).toHaveAttribute('href', 'https://www.facebook.com/share/1Bsu3Uv298/');
  const qicheng = page.locator('#qicheng-album');
  await expect(qicheng).toContainText('〈想起青春的我們〉');
  await expect(qicheng).toContainText('共同作詞');
  await expect(qicheng).toContainText('共同作曲');
  await expect(qicheng).toContainText('共同編曲');
  await expect(qicheng).toContainText('共同攝影');
  await expect(qicheng).toContainText('MV promotion');
  await expect(qicheng.getByRole('link', { name: /Books.com.tw/ })).toHaveAttribute('href', 'https://www.books.com.tw/products/0020194166');
  const civic = page.locator('#safe-nuu-road');
  await expect(civic).toContainText('more than 1,000');
  await expect(civic.getByRole('link', { name: /contemporary report with details/ })).toHaveAttribute('href', /will-news\.info/);
  const studio = page.locator('#bongboloo');
  await expect(studio).toBeVisible();
  await expect(studio).toContainText('FOUNDER & STUDIO LEAD');
  for (const service of ['brand design', 'graphic design', 'web design', 'digital marketing', 'arts and cultural events']) {
    await expect(studio).toContainText(service);
  }
  await expect(studio.getByRole('link', { name: 'Visit the studio website' })).toHaveAttribute('href', 'https://bongboloo.com/');
  await expect(studio.locator('address')).toHaveCount(0);
  await expect(studio.locator('a[href^="tel:"], a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Read the journal article/ })).toHaveAttribute('href', 'https://doi.org/10.1155/jfq/8812946');
  const exhibition = page.locator('#version-incompatible');
  await expect(exhibition).toBeVisible();
  await expect(exhibition).toContainText('昊昊');
  await expect(exhibition).toContainText('法西');
  await expect(exhibition).toContainText('薏仁');
  await expect(exhibition).toContainText('Freedom Men Art Apartments');
  await expect(exhibition).toContainText('7 June 2020');
  await expect(exhibition.getByRole('link', { name: /original Facebook exhibition record/ })).toHaveAttribute(
    'href',
    'https://www.facebook.com/100064377534604/posts/pfbid021pdik3Yk4xBPcBPQUrLYdjnBxqPYynfccqRyR3z7eFWbnQRWUrmNB71X8UFoA16hl/'
  );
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
  // Commit navigation first so a delayed stylesheet cannot stall DOMContentLoaded.
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('body')).toBeVisible();
  const stylesheet = page.locator('link[rel="stylesheet"][href$="/assets/css/portfolio.css"]');
  await expect(stylesheet).toHaveCount(1);
  await expect.poll(() => stylesheet.evaluate(link => Boolean(link.sheet && link.sheet.cssRules.length)), {
    message: 'responsive overflow check requires the portfolio stylesheet to be applied',
    timeout: 15000
  }).toBe(true);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});



async function expectPortfolioStylesheet(page, path) {
  // Do not wait for the window load event: unrelated resources can delay it.
  // Wait for the document, then explicitly poll this stylesheet's CSSOM below.
  await page.goto(path, { waitUntil: 'domcontentloaded', timeout: 45000 });

  // Select this portfolio's stylesheet explicitly. A page can contain other
  // stylesheets (for example, reset/theme CSS); reading the first stylesheet
  // would produce false diagnostics.
  const stylesheet = page.locator('link[rel="stylesheet"][href$="/assets/css/portfolio.css"]');
  await expect(stylesheet, 'the portfolio stylesheet link should exist exactly once').toHaveCount(1);

  await expect.poll(() => stylesheet.evaluate(link => Boolean(link.sheet && link.sheet.cssRules.length)), {
    message: 'the portfolio stylesheet should finish loading and expose CSS rules',
    timeout: 15000
  }).toBe(true);

  const stylesheetState = await stylesheet.evaluate(link => {
    const rules = link.sheet ? Array.from(link.sheet.cssRules) : [];
    return {
      href: link.href,
      media: link.media,
      disabled: link.disabled,
      loaded: Boolean(link.sheet),
      ruleCount: rules.length,
      bodyRules: rules.filter(rule => /^body\s*\{/.test(rule.cssText)),
      rootRule: rules.find(rule => rule.selectorText === ':root')?.cssText || null,
      rootRuleBackgroundVariable: rules.find(rule => rule.selectorText === ':root')?.style?.getPropertyValue('--bg').trim() || '',
      rootBackgroundVariable: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      headerDisplay: getComputedStyle(document.querySelector('.site-header')).display
    };
  });

  expect(stylesheetState.loaded, `stylesheet should be attached: ${stylesheetState.href}`).toBe(true);
  expect(stylesheetState.ruleCount, `stylesheet should contain parsed rules: ${stylesheetState.href}`).toBeGreaterThan(0);
  expect(stylesheetState.bodyRules, 'the portfolio stylesheet should define a body rule').not.toHaveLength(0);
  expect(stylesheetState.disabled, `stylesheet must be enabled: ${JSON.stringify(stylesheetState)}`).toBe(false);
  expect(stylesheetState.rootRule, `stylesheet should include a :root rule: ${JSON.stringify(stylesheetState)}`).not.toBeNull();
  expect(stylesheetState.rootRuleBackgroundVariable).toBe('#0b1220');
  expect(stylesheetState.rootBackgroundVariable, `:root custom property should be applied: ${JSON.stringify(stylesheetState)}`).toBe('#0b1220');
  expect(stylesheetState.bodyBackground).toBe('rgb(11, 18, 32)');
  expect(stylesheetState.headerDisplay).toBe('flex');

  // Verify the CSS asset itself, not an unrelated stylesheet response.
  const assetResponse = await page.request.get(stylesheetState.href);
  expect(assetResponse.status()).toBe(200);
  expect(assetResponse.headers()['content-type'] || '').toContain('text/css');
  const cssText = await assetResponse.text();
  expect(cssText).toContain(':root');
  expect(cssText).toContain('--bg');
}

test('mobile navigation and work sections use the responsive layout', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/work/', { waitUntil: 'domcontentloaded' });
  const nav = page.locator('.site-nav');
  await expect(nav).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Work' })).toBeVisible();
  const columns = await page.locator('.work-section').first().evaluate(element =>
    getComputedStyle(element).gridTemplateColumns.split(' ').length
  );
  expect(columns, 'mobile work sections should collapse to a single column').toBe(1);
});

test('homepage loads and applies the portfolio stylesheet', async ({ page }) => {
  await expectPortfolioStylesheet(page, '/');
});

test('selected work page loads and applies the portfolio stylesheet', async ({ page }) => {
  await expectPortfolioStylesheet(page, '/work/');
  await expect(page.locator('.work-entry').first()).toHaveCSS('background-color', 'rgb(17, 28, 46)');
});
