import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  '/', '/unlimited', '/es', '/it/about', '/building/villa-la-rotonda', '/architect/andrea-palladio', '/architects', '/es/buildings', '/past', '/themes', '/es/themes/women',
];

for (const path of PAGES) {
  test(`${path} has no WCAG A or AA violations`, async ({ page }) => {
    await page.goto(path);
    if (['/', '/unlimited', '/es', '/es/themes/women'].includes(path)) await page.getByTestId('game-board').waitFor();
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });
}
