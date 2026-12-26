import { test, expect } from '@playwright/test';

const TEXT = {
  en: { counter: 'Guess 1 of 6', submit: 'Guess', next: 'Guess 2 of 6', axes: ['Era', 'Movement', 'Based in', 'Usual work'] },
  es: { counter: 'Intento 1 de 6', submit: 'Adivinar', next: 'Intento 2 de 6', axes: ['Época', 'Movimiento', 'Sede', 'Obra habitual'] },
  it: { counter: 'Tentativo 1 di 6', submit: 'Indovina', next: 'Tentativo 2 di 6', axes: ['Epoca', 'Movimento', 'Sede', 'Opere tipiche'] },
};

for (const [locale, text] of Object.entries(TEXT)) {
  test(`plays in ${locale}, on a phone, without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(locale === 'it' ? '/es' : '/it');
    await page.getByTestId(`locale-link-${locale}`).click();
    await expect(page).toHaveURL(locale === 'en' ? /:\d+\/$/ : new RegExp(`/${locale}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', locale);

    const status = page.getByTestId('round-status');
    await expect(status).toContainText(text.counter);
    // Any architect will do; Barragán and Bo Bardi cannot both be the answer.
    await page.locator('#architect-guess').fill('Luis Barragán');
    await page.getByRole('button', { name: text.submit, exact: true }).click();
    if (await page.getByTestId('reveal').isHidden()) {
      await expect(status).toContainText(text.next);
      await expect(page.getByRole('columnheader')).toHaveText(text.axes);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
