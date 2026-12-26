import { test, expect } from '@playwright/test';

test('walks from a building to its architect and movement, sources and credits included', async ({ page }) => {
  await page.goto('/es/buildings');
  await page.locator('a[href="/es/building/villa-la-rotonda"]').first().click();
  await expect(page).toHaveURL(/\/es\/building\/villa-la-rotonda$/);
  await expect(page.getByTestId('archive-headline')).toContainText('Rotonda');
  const credit = page.getByTestId('archive-provenance').first();
  await expect(credit.locator('a[href*="commons.wikimedia.org"]')).toHaveCount(1);
  await expect(page.getByTestId('sources').locator('a').first()).toBeVisible();

  await page.getByTestId('archive-architect-link').click();
  await expect(page).toHaveURL(/\/es\/architect\/andrea-palladio$/);
  await expect(page.getByTestId('archive-headline')).toContainText('Palladio');
  await expect(page.getByTestId('sources')).toBeVisible();

  await page.locator('a[href^="/es/movement/"]').first().click();
  await expect(page).toHaveURL(/\/es\/movement\//);
  await expect(page.getByTestId('archive-headline')).toBeVisible();
});

test('serves each language at its own address, linked to the others', async ({ page }) => {
  await page.goto('/it/building/therme-vals');
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/it\/building\/therme-vals$/);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', /\/es\/building\/therme-vals$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /[^t]\/building\/therme-vals$/);
  const share = await page.locator('meta[property="og:image"]').getAttribute('content');
  const image = await page.request.get(new URL(share!).pathname);
  expect(image.headers()['content-type']).toBe('image/jpeg');
});

test('keeps old addresses working', async ({ request }) => {
  const target = async (path: string) => {
    const res = await request.get(path, { maxRedirects: 0 });
    // Next carries the old query along; the page's canonical address drops it.
    return [res.status(), res.headers().location?.split('?')[0]];
  };
  expect(await target('/building/therme-vals?lang=es')).toEqual([308, '/es/building/therme-vals']);
  expect(await target('/?lang=it')).toEqual([308, '/it']);
  expect(await target('/?mode=unlimited')).toEqual([308, '/unlimited']);
  expect(await target('/en/about')).toEqual([308, '/about']);
  expect((await target('/?lang=en'))[0]).toBeLessThan(400);
  expect((await target('/building/nowhere'))[0]).toBe(404);
  expect((await target('/fr'))[0]).toBe(404);
});

test('describes a building whose photo may not be published, without one', async ({ page }) => {
  await page.goto('/es/building/harpa-reykjavik');
  await expect(page.getByTestId('no-photo')).toBeVisible();
  await expect(page.getByTestId('archive-photo')).toHaveCount(0);
  await expect(page.getByTestId('sources')).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/site-es\.jpg$/);
  for (const path of ['/buildings/harpa-reykjavik.avif', '/t/harpa-reykjavik.avif', '/og/harpa-reykjavik.jpg']) {
    expect((await page.request.get(path)).status(), path).toBe(404);
  }
});
