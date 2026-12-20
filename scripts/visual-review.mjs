import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const url = process.env.PORTFOLIO_REVIEW_URL || 'http://127.0.0.1:5173/';
const directory = 'artifacts/visual';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.PORTFOLIO_BROWSER });
try {
  for (const colorScheme of ['dark', 'light']) {
    for (const device of [
      { name: 'desktop', width: 1440, height: 1000 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const page = await browser.newPage({
        viewport: device,
        colorScheme,
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
      });
      const name = `${colorScheme}-${device.name}`;
      const shot = (suffix) =>
        page.screenshot({ path: `${directory}/${name}-${suffix}.png`, animations: 'disabled' });
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await page.getByRole('complementary', { name: 'Project spotlight' }).waitFor();
      await shot('hero');
      for (const id of ['work', 'catalogue', 'experience', 'about', 'skills', 'journey', 'contact']) {
        await page.locator(`#${id}`).evaluate((element) => element.scrollIntoView());
        await shot(id);
      }
      for (const [suffix, selector] of [
        ['catalogue-end', '.project-collection:last-child .project-index li:nth-last-child(4)'],
        ['experience-end', '#regional-technologies'],
      ]) {
        await page.locator(selector).evaluate((element) => element.scrollIntoView());
        await shot(suffix);
      }
      await page.getByRole('button', { name: 'Certifications', exact: true }).click();
      await page.locator('.timeline li').first().evaluate((element) => element.scrollIntoView());
      await shot('certifications');
      for (const id of [
        'healthcare-agentic-intelligence',
        'cardiovascular-risk',
        'review-rating-classification',
        'document-tracker',
        'anemia-classification',
        'async-api',
      ]) {
        await page.goto(new URL(`#project/${id}`, url).href);
        await page.locator('.case-page h1').waitFor();
        await page.evaluate(() => document.fonts.ready);
        await shot(id);
        await page.locator('#case-implementation').evaluate((element) => element.scrollIntoView());
        await shot(`${id}-implementation`);
      }
      await page.goto(url);
      if (device.name === 'mobile') {
        await page.getByRole('button', { name: 'Open menu' }).click();
        await shot('menu');
        await page.keyboard.press('Escape');
      }
      await page.getByRole('button', { name: 'Ask Minza' }).click();
      const assistant = page.getByRole('dialog', { name: 'Portfolio assistant' });
      await assistant.getByRole('button', { name: 'Show me your NLP project.' }).click();
      await assistant
        .getByRole('link', { name: 'Customer Review Rating Classification on GitHub' })
        .waitFor();
      await shot('assistant');
      await page.keyboard.press('Escape');
      await page.goto(new URL('#resume', url).href);
      await page.getByRole('link', { name: 'Download PDF' }).waitFor();
      await shot('resume');
      await page.close();
    }
  }
} finally {
  await browser.close();
}
