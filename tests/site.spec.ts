import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { featuredProjects, projects } from '../src/content/projects';

const assistant = (page: Page) => page.getByRole('dialog', { name: 'Portfolio assistant' });
const resume = (page: Page) => page.getByRole('dialog', { name: 'Résumé' });
const launch = (page: Page) => page.getByRole('button', { name: 'Ask Minza' });
const catalogue = (page: Page) => page.getByRole('region', { name: 'Project catalogue' });
const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const audit = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();

test('loads pre-rendered production HTML, metadata and local assets with no frontend errors', async ({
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
  const response = await request.get('./');
  const html = await response.text();
  const retired = ['Intelligence', 'engineered.'].join(', ');
  expect(html).toContain('Intelligent Invoice Parser');
  expect(html).not.toContain(retired);
  await page.goto('./');
  await expect(heading(page)).toHaveText('Minza Sadiq');
  await expect(page).toHaveTitle(/Minza Sadiq — Artificial Intelligence & Data Science/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://m1nza.github.io/website/',
  );
  await expect(page.getByRole('link', { name: 'View résumé', exact: true }).first()).toBeVisible();
  const anchors = await page
    .locator('main a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  for (const hash of new Set(anchors)) {
    if (hash === '#resume') continue;
    await expect(page.locator(hash)).toHaveCount(1);
  }
  const menu = await request.get('./sitemap.xml');
  expect((await menu.text()).match(/<loc>/g)).toHaveLength(projects.length + 1);
  const social = await request.get('./images/social-preview.png');
  expect(social.ok()).toBe(true);
  expect(social.headers()['content-type']).toContain('image/png');
  expect(errors).toEqual([]);
});

test('pre-renders all standalone case studies with distinct titles, canonical URLs and source links', async ({
  request,
}) => {
  for (const project of projects) {
    const response = await request.get(`./projects/${project.id}/`);
    expect(response.status(), project.id).toBe(200);
    const html = await response.text();
    expect(html).toContain(`data-project-id="${project.id}"`);
    expect(html).toContain(`/website/projects/${project.id}/"`);
    expect(html).toContain('case-implementation');
    if (project.source.kind === 'public') {
      expect(html).toContain(`https://github.com/M1nza/${project.source.repository}`);
      expect(html).toContain(
        `https://github.com/M1nza/${project.source.repository}/blob/main/README.md`,
      );
    } else {
      expect(html).toContain('Private repository');
      expect(html).not.toContain('github.com/M1nza/Healthcare-agentic-intelligence');
    }
  }
});

test('shows repository and case-study links separately on featured cards and all catalogue entries', async ({
  page,
}) => {
  await page.goto('./#catalogue');
  const rows = catalogue(page).locator('.index-row');
  await expect(rows).toHaveCount(20);
  await expect(page.locator('.feature')).toHaveCount(6);
  for (const project of projects) {
    const row = rows.filter({ has: page.getByRole('heading', { name: project.short, exact: true }) });
    const card = page
      .locator('.feature')
      .filter({ has: page.getByRole('heading', { name: project.short, exact: true }) });
    for (const entry of featuredProjects.includes(project) ? [row, card] : [row]) {
      await expect(
        entry.getByRole('link', { name: `View case study: ${project.short}`, exact: true }),
      ).toHaveAttribute('href', new RegExp(`/projects/${project.id}/$`));
      if (project.source.kind === 'public') {
        await expect(
          entry.getByRole('link', { name: `GitHub repository: ${project.short}`, exact: true }),
        ).toHaveAttribute('href', `https://github.com/M1nza/${project.source.repository}`);
      } else {
        await expect(entry.getByText('Private repository', { exact: true })).toBeVisible();
        await expect(entry.getByRole('link', { name: /GitHub repository/ })).toHaveCount(0);
      }
    }
  }
});

test('opens every catalogue case study as a page and returns to its catalogue entry', async ({
  page,
}) => {
  test.setTimeout(80_000);
  await page.goto('./#catalogue');
  for (const project of projects) {
    const link = catalogue(page).getByRole('link', {
      name: `View case study: ${project.short}`,
      exact: true,
    });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#project/${project.id}$`));
    await expect(heading(page)).toHaveText(project.title);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    if (project.source.kind === 'public')
      await expect(page.getByRole('link', { name: 'README', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Back to projects', exact: true }).first().click();
    await expect(link).toBeFocused();
  }
});

test('searches repository names and disciplines, filters collections and clears empty states', async ({
  page,
}) => {
  await page.goto('./#catalogue');
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  await search.fill('FastAPI');
  await expect(catalogue(page).getByRole('status')).toHaveText('2 projects of 20');
  await page
    .getByRole('combobox', { name: 'Project category' })
    .selectOption('Agentic AI & LLM Systems');
  await expect(catalogue(page).getByRole('status')).toHaveText('1 project of 20');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByRole('combobox', { name: 'Project collection' }).selectOption('Earlier work');
  await expect(catalogue(page).getByRole('status')).toHaveText('6 projects of 20');
  await search.fill('Reddit-Keyword-Analyzer');
  await expect(catalogue(page).getByRole('status')).toHaveText('1 project of 20');
  await search.fill('no such project');
  await expect(page.getByText('No projects match your search.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(catalogue(page).getByRole('status')).toHaveText('20 projects');
});

test('preserves catalogue filters, scroll and focus across browser back and forward', async ({
  page,
}) => {
  await page.goto('./#catalogue');
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('concrete');
  const link = catalogue(page).getByRole('link', {
    name: 'View case study: Neural Network Optimisation with PSO',
  });
  await link.scrollIntoViewIfNeeded();
  const scroll = await page.evaluate(() => scrollY);
  await link.click();
  await expect(page.locator('#case-heading')).toBeFocused();
  await page.goBack();
  await expect(page.getByRole('searchbox', { name: 'Search projects' })).toHaveValue('concrete');
  await expect(link).toBeFocused();
  expect(Math.abs((await page.evaluate(() => scrollY)) - scroll)).toBeLessThan(10);
  await page.goForward();
  await expect(heading(page)).toContainText('Particle Swarm Optimisation');
});

test('supports legacy hashes, related navigation, direct static URLs and home anchors', async ({
  page,
}) => {
  await page.goto('./#project/cardiovascular-risk');
  await expect(heading(page)).toContainText('Cardiovascular Risk');
  await page.reload();
  await expect(heading(page)).toContainText('Cardiovascular Risk');
  const related = page.getByRole('heading', { name: 'Related work' }).locator('..').getByRole('link');
  await related.first().click();
  await expect(page).not.toHaveURL(/#project\/cardiovascular-risk$/);
  await page.goBack();
  await expect(heading(page)).toContainText('Cardiovascular Risk');
  await page.goto('./projects/document-tracker/');
  await expect(heading(page)).toContainText('Document Tracker Analytics');
  await expect(page).toHaveTitle(/Document Tracker Analytics/);
  await page.getByRole('link', { name: 'Back to projects', exact: true }).first().click();
  await expect(page).toHaveURL(/#catalogue$/);
  await expect(catalogue(page)).toBeVisible();
  await page.goto('./#project/does-not-exist');
  await expect(heading(page)).toHaveText('Case study unavailable');
  await page.getByRole('link', { name: 'Browse all projects' }).click();
  await expect(catalogue(page)).toBeVisible();
});

test('reads a static case study without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto('./projects/review-rating-classification/');
    await expect(heading(page)).toContainText('Customer Review Rating Classification');
    const results = page.locator('#case-results');
    await expect(results.getByText(/^Unlabelled test reviews/)).toBeVisible();
    await expect(results.getByText('89,100', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Full modelling notebook' })).toHaveAttribute(
      'href',
      /final_code_cw2\.ipynb$/,
    );
  } finally {
    await page.close();
  }
});

test('jumps to technical evidence and copies a case-study URL', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./#project/cardiovascular-risk');
  await page
    .getByRole('navigation', { name: 'Case study sections' })
    .getByRole('link', { name: 'Technical evidence' })
    .click();
  await expect(page.locator('#case-evidence')).toBeFocused();
  await expect(page).toHaveURL(/#project\/cardiovascular-risk$/);
  await expect(page.getByRole('link', { name: 'CTGAN augmentation notebook' })).toHaveAttribute(
    'href',
    /\/blob\/main\/augment\.ipynb$/,
  );
  await page.getByRole('button', { name: 'Copy project link' }).click();
  await expect(
    page.getByRole('status', { name: '' }).filter({ hasText: 'Project link copied.' }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
    /\/projects\/cardiovascular-risk\/$/,
  );
});

test('links to specific standalone case-study sections and supports browser history', async ({
  page,
}) => {
  await page.goto('./projects/cardiovascular-risk/');
  const nav = page.getByRole('navigation', { name: 'Case study sections' });
  const evidence = nav.getByRole('link', { name: 'Technical evidence' });
  await evidence.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/cardiovascular-risk\/#case-evidence$/);
  await expect(page.locator('#case-evidence')).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/\/projects\/cardiovascular-risk\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/#case-evidence$/);
  await page.reload();
  await expect(page.locator('#case-evidence > h2')).toBeInViewport();
});

test('displays historically qualified metrics with readable chart labels', async ({ page }) => {
  const results = page.locator('#case-results');
  await page.goto('./#project/review-rating-classification');
  await expect(results.getByText('67.90%', { exact: true })).toBeVisible();
  await expect(results.getByText('59.57%', { exact: true })).toBeVisible();
  await expect(results.getByText('Historical validation results')).toBeVisible();
  await expect(results.getByText(/60% calibrated linear SVM and 40% LightGBM/)).toBeVisible();
  await page.goto('./#project/cardiovascular-risk');
  await expect(results.getByText('0.9312', { exact: true })).toBeVisible();
  await expect(results.getByText('4.13', { exact: true })).toBeVisible();
  await expect(page.getByText(/augmented before the recorded split/)).toBeVisible();
  const saved = page.getByRole('img', { name: /Two scatter plots compare SHAP and LIME/ });
  await saved.scrollIntoViewIfNeeded();
  await expect
    .poll(() => saved.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
});

test('runs the labelled retrieval, tokenisation and shared reader demonstrations', async ({
  page,
}) => {
  await page.goto('./#project/healthcare-agentic-intelligence');
  await page.getByRole('button', { name: 'Is weekend imaging available?' }).click();
  for (let step = 0; step < 5; step++) await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.getByText(/contains no confirmation of weekend imaging/)).toBeVisible();
  await expect(page.getByRole('link', { name: /GitHub repository/ })).toHaveCount(0);
  await page.goto('./#project/review-rating-classification');
  await page.getByRole('textbox', { name: 'Sample review' }).fill('Good coffee today!');
  await expect(page.getByText('good coffee · coffee today')).toBeVisible();
  await page.goto('./#project/document-tracker');
  await page.getByRole('button', { name: 'Research digest' }).click();
  await expect(page.locator('.overlap-results li').first()).toContainText('2 shared readers');
  await expect(page.getByRole('link', { name: 'Tiny event sample' })).toHaveAttribute(
    'href',
    /sample_tiny\.json$/,
  );
});

test('connects hero evidence, professional roles, skills and education', async ({ page }) => {
  await page.goto('./');
  const spotlight = page.getByRole('complementary', { name: 'Project spotlight' });
  await expect(spotlight.getByRole('link', { name: /Customer Review/ })).toBeVisible();
  await page.goto('./#regional-technologies');
  await expect(page.locator('#regional-technologies')).toHaveAttribute('open', '');
  await page.locator('#regional-technologies').getByRole('link', { name: 'View case study' }).click();
  await expect(heading(page)).toContainText('AutoWeave');
  await page.goto('./#skills');
  const skills = page.getByRole('region', { name: 'Capability explorer' });
  await skills.getByRole('button', { name: 'Applications & delivery' }).click();
  await skills.getByRole('button', { name: 'FastAPI', exact: true }).click();
  await expect(skills.getByText(/Returned a job ID/)).toBeVisible();
  await expect(
    skills.getByRole('link', { name: 'GitHub repository: Asynchronous Document Job API' }),
  ).toHaveAttribute('href', /Async-API-Development$/);
  await skills.getByRole('link', { name: 'View case study: Asynchronous Document Job API' }).click();
  await expect(heading(page)).toContainText('Asynchronous Document Job API');
  await page.goto('./#journey');
  await expect(page.getByText('University of Calicut', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Certifications', exact: true }).click();
  await expect(page.getByRole('link', { name: 'View credential' })).toHaveCount(3);
});

test('answers questions with verified case and GitHub links and retains or clears history', async ({
  page,
}) => {
  await page.goto('./');
  await launch(page).click();
  await assistant(page).getByRole('button', { name: 'Show me your NLP project.' }).click();
  await expect(
    assistant(page).getByRole('link', { name: 'Customer Review Rating Classification on GitHub' }),
  ).toHaveAttribute('href', /NLP-customer-review-rating-classification$/);
  const question = assistant(page).getByRole('textbox', { name: 'Ask about the portfolio' });
  await question.fill('What was the validation accuracy?');
  await question.press('Enter');
  await expect(assistant(page).getByText(/67.90%.*60% SVM/s)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(launch(page)).toBeFocused();
  await launch(page).click();
  await expect(
    assistant(page).getByText('What was the validation accuracy?', { exact: true }),
  ).toBeVisible();
  await assistant(page).getByRole('button', { name: 'Clear conversation' }).click();
  await expect(assistant(page).getByText('Suggested questions')).toBeVisible();
  await assistant(page).getByRole('button', { name: 'Show me your NLP project.' }).click();
  await assistant(page)
    .getByRole('link', { name: 'Customer Review Rating Classification', exact: true })
    .click();
  await expect(heading(page)).toContainText('Customer Review Rating Classification');
});

test('answers follow-ups using the case or recently named project and restores that context', async ({
  page,
}) => {
  await page.goto('./projects/anemia-classification/');
  await page.evaluate(() => {
    sessionStorage.setItem('minza-assistant-questions', JSON.stringify(['Where is her resume?']));
  });
  await launch(page).click();
  const dialog = assistant(page);
  const input = dialog.getByRole('textbox', { name: 'Ask about the portfolio' });
  const latest = dialog.locator('.assistant-answer').last();
  async function ask(question: string) {
    await input.fill(question);
    await input.press('Enter');
  }
  await expect(dialog.getByText('Where is her resume?')).toBeVisible();
  await ask('What was the test accuracy?');
  await expect(latest).toContainText('XGBoost test accuracy: 99.89%');
  await ask('Show me your NLP project.');
  await expect(latest.getByRole('link', { name: /Customer Review.* on GitHub/ })).toBeVisible();
  await ask('What was the test accuracy?');
  await expect(latest).toContainText('89,100 test reviews were unlabelled');
  await page.reload();
  await launch(page).click();
  await expect(latest).toContainText('89,100 test reviews were unlabelled');
  await page.goto('./projects/cardiovascular-risk/');
  await launch(page).click();
  await ask('What was the test accuracy?');
  await expect(latest).toContainText('documented test accuracy figure is unavailable');
  await expect(
    latest.getByRole('link', { name: /Cardiovascular Risk Prediction on GitHub/ }),
  ).toBeVisible();
});

test('preserves persisted themes, résumé actions and professional contact URLs', async ({
  page,
  request,
}) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('link', { name: 'View résumé', exact: true }).first().click();
  await expect(resume(page)).toBeVisible();
  const download = resume(page).getByRole('link', { name: /Download PDF/ });
  await expect(download).toHaveAttribute('download', '');
  const pdf = await request.get((await download.getAttribute('href'))!);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  await expect(resume(page).getByRole('link', { name: 'Open PDF' })).toHaveAttribute(
    'target',
    '_blank',
  );
  await page.keyboard.press('Escape');
  await page.goto('./#contact');
  const contact = page.getByRole('region', { name: 'Contact' });
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/minza-sadiq/',
  );
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/M1nza',
  );
  await expect(contact.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:/);
});

test('supports skip links, keyboard modal containment and Escape under reduced motion', async ({
  page,
}) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(
    true,
  );
  await launch(page).focus();
  await page.keyboard.press('Enter');
  await expect(
    assistant(page).getByRole('button', { name: 'Close Portfolio assistant' }),
  ).toBeFocused();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.closest('dialog') !== null)).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(launch(page)).toBeFocused();
});

test('mobile menu closes on selection, supports Escape and moves focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const open = page.getByRole('button', { name: 'Open menu' });
  await open.click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu.getByRole('link', { name: 'Work' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await menu.getByRole('link', { name: 'Experience' }).click();
  await expect(menu).toBeHidden();
  await expect(page.getByRole('region', { name: 'Professional experience' })).toBeFocused();
});

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
  test(`responsive homepage and flagship case study fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./#catalogue');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await expect(
      catalogue(page).getByRole('link', {
        name: 'GitHub repository: Explainable Cardiovascular Risk Prediction',
        exact: true,
      }),
    ).toBeVisible();
    await page.goto('./#project/cardiovascular-risk');
    await expect(heading(page)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await expect(page.getByRole('link', { name: 'README', exact: true })).toBeVisible();
  });
}

for (const colorScheme of ['dark', 'light'] as const) {
  test(`axe WCAG checks on the homepage, study, résumé and assistant in ${colorScheme}`, async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.emulateMedia({ colorScheme });
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    expect((await audit(page)).violations).toEqual([]);
    await page.goto('./#project/review-rating-classification');
    await expect(heading(page)).toContainText('Rating Classification');
    expect((await audit(page)).violations).toEqual([]);
    await launch(page).click();
    await expect(assistant(page)).toBeVisible();
    expect((await audit(page)).violations).toEqual([]);
    await page.keyboard.press('Escape');
    await page.goto('./#resume');
    await expect(resume(page)).toBeVisible();
    expect((await audit(page)).violations).toEqual([]);
  });
}
