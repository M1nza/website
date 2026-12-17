import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const launch = (page: Page) => page.getByRole('button', { name: 'Ask Minza' });
const dialog = (page: Page) => page.getByRole('dialog');

test('loads production HTML and local assets without frontend errors', async ({
  page,
  request,
  baseURL,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && response.url().startsWith(baseURL!)) errors.push(response.url());
  });
  const response = await request.get(baseURL!);
  expect(await response.text()).toContain('Intelligent Invoice Parser');
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Intelligence,\s*engineered/);
  await expect(page.locator('img.atlas-art')).toHaveJSProperty('complete', true);
  expect(
    await page.locator('img.atlas-art').evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBeGreaterThan(0);
  const anchors = await page
    .locator('main a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  for (const hash of new Set(anchors)) {
    if (hash.startsWith('#project/') || hash === '#resume') continue;
    await expect(page.locator(hash)).toHaveCount(1);
  }
  const httpLinks = await page
    .locator('a[href^="http"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).hostname));
  expect(
    httpLinks.every((domain) =>
      ['www.linkedin.com', 'github.com', 'www.credly.com', 'www.coursera.org'].includes(domain),
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test('opens all 13 case studies from the catalogue', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('./#catalogue');
  const links = page.locator('.project-index li a');
  await expect(links).toHaveCount(13);
  for (let i = 0; i < 13; i++) {
    const link = links.nth(i);
    const title = await link.locator('strong').innerText();
    await link.click();
    await expect(dialog(page).getByRole('heading', { name: title, exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog(page)).toHaveCount(0);
  }
});

test('searches projects, filters categories and recovers from empty results', async ({ page }) => {
  await page.goto('./#catalogue');
  await page.getByRole('searchbox').fill('fastapi');
  await expect(page.locator('.project-index li')).toHaveCount(2);
  await page
    .getByRole('combobox', { name: 'Project category' })
    .selectOption('Agentic & Generative AI');
  await expect(page.locator('.project-index li')).toHaveCount(1);
  await page.getByRole('searchbox').fill('quartz piano');
  await expect(page.getByText('No projects match your search.')).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.locator('.project-index li')).toHaveCount(13);
});

test('supports direct hashes, reload, browser history and related links', async ({ page }) => {
  await page.goto('./#project/cardiovascular-risk');
  await expect(dialog(page).getByText('0.931', { exact: true })).toBeVisible();
  await page.reload();
  await expect(
    dialog(page).getByRole('heading', { name: /Explainable Machine Learning/ }),
  ).toBeVisible();
  await dialog(page).locator('.related a').first().click();
  await expect(page).not.toHaveURL(/#project\/cardiovascular-risk$/);
  await page.goBack();
  await expect(dialog(page).getByText('0.931', { exact: true })).toBeVisible();
  await page.goForward();
  await expect(page).not.toHaveURL(/#project\/cardiovascular-risk$/);
  await page.goto('./#project/unknown');
  await dialog(page).getByRole('link', { name: 'Browse all projects' }).click();
  await expect(page).toHaveURL(/#catalogue$/);
  await expect(dialog(page)).toHaveCount(0);
});

test('runs the scripted retrieval and review tokenisation demonstrations', async ({ page }) => {
  await page.goto('./#project/healthcare-agentic-intelligence');
  await dialog(page).getByRole('button', { name: 'Is weekend imaging available?' }).click();
  for (let step = 0; step < 5; step++)
    await dialog(page).getByRole('button', { name: 'Next stage' }).click();
  await expect(
    dialog(page).getByText(/It contains no confirmation of weekend imaging/),
  ).toBeVisible();
  await dialog(page).getByRole('button', { name: 'Restart example' }).click();
  await expect(dialog(page).getByText(/It contains no confirmation of weekend imaging/)).toHaveCount(
    0,
  );
  await page.goto('./#project/review-rating-classification');
  await dialog(page)
    .getByRole('textbox', { name: 'Sample review' })
    .fill('Bright coffee, quiet room.');
  await expect(dialog(page).getByText('bright coffee · coffee quiet · quiet room')).toBeVisible();
});

test('works through navigation, role details, capability evidence and journey filtering', async ({
  page,
}) => {
  await page.goto('./');
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Experience' })
    .click();
  await expect(page).toHaveURL(/#experience$/);
  await page.locator('#regional-technologies summary').click();
  await expect(page.locator('#regional-technologies')).toHaveAttribute('open', '');
  await page.getByRole('button', { name: 'Software & tools' }).click();
  await page.getByRole('button', { name: 'FastAPI', exact: true }).click();
  await expect(
    page.locator('.evidence-panel').getByRole('link', { name: 'Async API Development' }),
  ).toHaveAttribute('href', '#project/async-api');
  await page
    .locator('.evidence-panel')
    .getByRole('link', { name: /Moro Hub/ })
    .click();
  await expect(page.locator('#moro-hub')).toHaveAttribute('open', '');
  await page.getByRole('button', { name: 'Certifications' }).click();
  await expect(page.locator('.timeline li')).toHaveCount(3);
  await expect(page.locator('.timeline').getByText(/DTRDJVCQHXGH/)).toBeVisible();
});

test('answers questions, retains the conversation, opens citations and clears history', async ({
  page,
}) => {
  await page.goto('./');
  await launch(page).click();
  await dialog(page)
    .getByRole('button', { name: /dissertation ROC-AUC/ })
    .click();
  await expect(dialog(page).getByText(/CAD diagnosis ROC-AUC: 0.931/)).toBeVisible();
  const field = dialog(page).getByRole('textbox', { name: 'Ask about the portfolio' });
  await field.fill('What is the weather tomorrow?');
  await field.press('Enter');
  await expect(dialog(page).getByText(/couldn’t find that/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(launch(page)).toBeFocused();
  await launch(page).click();
  await expect(
    dialog(page).getByText('What is the weather tomorrow?', { exact: true }),
  ).toBeVisible();
  await dialog(page)
    .getByRole('link', { name: 'Explainable Cardiovascular Risk Prediction' })
    .click();
  await expect(dialog(page)).toHaveAccessibleName('Case study');
  await page.keyboard.press('Escape');
  await launch(page).click();
  await dialog(page).getByRole('button', { name: 'Clear conversation' }).click();
  await expect(dialog(page).getByText('Suggested questions')).toBeVisible();
});

test('uses persisted themes and the local resume file', async ({ page, request }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'View résumé' }).click();
  const open = dialog(page).getByRole('link', { name: 'Open PDF' });
  const preview = dialog(page).getByRole('img', { name: /original résumé/ });
  await expect(preview).toBeVisible();
  await expect
    .poll(() => preview.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  const pdf = await open.getAttribute('href');
  expect(pdf).toMatch(/\/documents\/MINZA_SADIQ_RESUME\.pdf$/);
  const response = await request.get(pdf!);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 4).toString()).toBe('%PDF');
  const download = page.waitForEvent('download');
  await dialog(page).getByRole('link', { name: 'Download PDF' }).click();
  expect((await download).suggestedFilename()).toBe('MINZA_SADIQ_RESUME.pdf');
});

test('keyboard skip link, native modal containment and Escape', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const resume = page.getByRole('link', { name: 'View résumé' });
  await resume.focus();
  await page.keyboard.press('Enter');
  await expect(dialog(page).getByRole('button', { name: 'Close Résumé' })).toBeFocused();
  for (let index = 0; index < 7; index++) {
    await page.keyboard.press('Tab');
    const location = await page.evaluate(
      () =>
        document.activeElement === document.body ||
        Boolean(document.activeElement?.closest('dialog')),
    );
    expect(location).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(resume).toBeFocused();
  expect(
    await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe('auto');
});

test('the atlas updates its stage and shared-reader evidence responds to selection', async ({
  page,
}) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Delivery', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Delivery', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.getByText('Make the result usable')).toBeVisible();
  await page.goto('./#project/document-tracker');
  await dialog(page).getByRole('button', { name: 'Research digest' }).click();
  await expect(dialog(page).getByRole('button', { name: 'Research digest' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(dialog(page).locator('.overlap-results li').first()).toHaveText(
    /Field notes\s*2 shared readers/,
  );
  await expect(dialog(page).locator('.overlap-results li').last()).toHaveText(
    /Release memo\s*1 shared readers/,
  );
});

test('mobile menu supports keyboard dismissal and navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const open = page.getByRole('button', { name: 'Open menu' });
  await open.click();
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Work' }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Skills' })
    .click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(open).toHaveAttribute('aria-expanded', 'false');
});

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
  test(`responsive layout fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    const hero = page.getByRole('heading', { level: 1 });
    await expect(hero).toBeVisible();
    await page.goto('./#project/cardio' + 'vascular-risk');
    await expect(
      dialog(page).getByRole('heading', { name: /Explainable Machine Learning Models/ }),
    ).toBeVisible();
    const overflow = await dialog(page).evaluate((node) => node.scrollWidth - node.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

for (const colorScheme of ['dark', 'light'] as const) {
  test(`axe WCAG checks in ${colorScheme} theme`, async ({ page }) => {
    test.setTimeout(55_000);
    await page.emulateMedia({ colorScheme });
    await page.goto('./');
    const audit = () =>
      new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
    expect((await audit()).violations).toEqual([]);
    await launch(page).click();
    await expect(dialog(page).getByRole('heading')).toBeVisible();
    expect((await audit()).violations).toEqual([]);
    await page.keyboard.press('Escape');
    await page.goto('./#project/cardiovascular-risk');
    await expect(
      dialog(page).getByRole('heading', { name: /Explainable Machine Learning Models/ }),
    ).toBeVisible();
    expect((await audit()).violations).toEqual([]);
  });
}
