import { test, expect, type Page } from '@playwright/test';

// `?e2eBuilding=` pins the answer; only builds made with
// NEXT_PUBLIC_E2E_TEST_MODE=1 (see playwright.config.ts) honour it.
const PIN = '?e2eBuilding=therme-vals';
const CORRECT = 'Peter Zumthor';
const WRONG = ['Luis Barragán', 'Lina Bo Bardi', 'Frank Lloyd Wright', 'Ludwig Mies van der Rohe', 'Philip Johnson', 'Louis Sullivan'];

async function guess(page: Page, name: string) {
  await page.locator('#architect-guess').fill(name);
  await page.getByRole('button', { name: 'Guess', exact: true }).click();
}

test('wins after spending a look, and shows what gave it away', async ({ page }) => {
  const missing: string[] = [];
  page.on('response', (r) => { if (r.status() >= 400 && new URL(r.url()).hostname === 'localhost' && !r.url().includes('_vercel')) missing.push(r.url()); });
  await page.goto(`/${PIN}`);
  await expect(page.getByTestId('stage')).toHaveAttribute('data-view', 'detail-0');

  await guess(page, WRONG[0]);
  await expect(page.getByTestId('guess-row')).toHaveCount(1);
  await page.getByTestId('view-detail-1').click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-view', 'detail-1');
  await expect(page.getByTestId('view-detail-2')).toBeDisabled();

  await guess(page, 'zumthor');
  await expect(page.getByTestId('reveal-message')).toContainText('2 of 6');
  await expect(page.getByTestId('reveal-notes').locator('li')).toHaveCount(4);
  await expect(page.getByTestId('reveal-dossier')).toContainText(/\w{4,}/);
  await expect(page.getByTestId('reveal-photo')).toHaveJSProperty('complete', true);
  expect(missing).toEqual([]);
});

test('names the architect after six misses', async ({ page }) => {
  await page.goto(`/${PIN}`);
  for (const name of WRONG) await guess(page, name);
  await expect(page.getByTestId('reveal-message')).toContainText(CORRECT);
});

test('refuses unknown names and repeats without spending a guess', async ({ page }) => {
  await page.goto(`/${PIN}`);
  await guess(page, 'Zzyzx Notarealperson');
  await expect(page.getByTestId('guess-notice')).toContainText('Zzyzx');
  await guess(page, WRONG[0]);
  await guess(page, WRONG[0]);
  await expect(page.getByTestId('guess-notice')).toContainText('already guessed');
  await expect(page.getByTestId('round-status')).toContainText('Guess 2 of 6');
});

test('keeps guesses and looks across a reload', async ({ page }) => {
  await page.goto(`/${PIN}`);
  await guess(page, WRONG[0]);
  await page.getByTestId('fact-where').getByRole('button').click();
  await expect(page.getByTestId('fact-where')).toContainText('Switzerland');
  await page.reload();
  await expect(page.getByTestId('guess-row')).toHaveCount(1);
  await expect(page.getByTestId('fact-where')).toContainText('Switzerland');
});

test('plays with the keyboard alone', async ({ page }) => {
  await page.goto(`/${PIN}`);
  await page.locator('#architect-guess').focus();
  await page.keyboard.type('zumt');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('reveal')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeFocused();
});

test('deals another building in unlimited', async ({ page }) => {
  await page.goto(`/unlimited${PIN}`);
  await guess(page, CORRECT);
  await expect(page.getByTestId('reveal-share-preview')).not.toContainText('#');
  await page.getByRole('button', { name: 'Next building' }).click();
  await expect(page.getByTestId('round-status')).toContainText('Guess 1 of 6');
});

test('never sends the answer in the page, its files’ names or the photo addresses', async ({ page }) => {
  const urls: string[] = [];
  page.on('request', (r) => urls.push(decodeURIComponent(r.url())));
  await page.goto('/');
  await page.getByTestId('game-board').waitFor();
  await page.waitForLoadState('networkidle');
  expect(urls.filter((u) => /\/(buildings|og|t)\//.test(u))).toEqual([]);
});

test('plays a past puzzle without touching the streak', async ({ page }) => {
  await page.goto('/past');
  await page.getByTestId('past-list').getByRole('link', { name: '#1 ' }).last().click();
  await guess(page, WRONG[0]);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['architectle:v1:history']);
});

test('plays a themed round from the list of names, and saves its picture', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/themes');
  await page.getByRole('link', { name: /Africa/ }).click();
  await page.getByTestId('name-list').locator('summary').click();
  const names = page.getByTestId('name-list').getByRole('button');
  for (let i = 0; i < 6 && await page.getByTestId('game-board').isVisible(); i += 1) await names.nth(i).click();
  await expect(page.getByTestId('reveal')).toBeVisible();
  // The long link in the share text must not push the page sideways.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  const download = page.waitForEvent('download');
  await page.getByTestId('reveal-save-image').click();
  expect((await download).suggestedFilename()).toBe('architectle.png');
  await page.getByRole('button', { name: 'Next building' }).click();
  await expect(page.getByTestId('game-board')).toBeVisible();
});
