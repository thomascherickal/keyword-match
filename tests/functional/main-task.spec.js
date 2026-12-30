import { test, expect } from '@playwright/test';

async function tabTo(page, locator) {
  for (let i = 0; i < 80; i += 1) {
    if (await locator.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('not reachable by keyboard');
}

test('paste, compare and save by keyboard, with no request made', async ({ page }) => {
  await page.route('https://openrouter.ai/**', (r) => r.fulfill({ json: { data: [] }, headers: { 'access-control-allow-origin': '*' } })); // tabbing may pass the assistant
  await page.goto('./#/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForLoadState('networkidle');
  const requests = [];
  page.context().on('request', (r) => requests.push(r.url()));
  await tabTo(page, page.getByLabel('Job description'));
  await page.keyboard.type('Requirements\nMust know Python and Kubernetes. Terraform is a plus.');
  await tabTo(page, page.getByLabel('Your resume', { exact: true }));
  await page.keyboard.type('Five years of Python and Terraform.');
  await tabTo(page, page.getByRole('button', { name: 'Compare' }));
  await page.keyboard.press('Enter');
  await expect(page.locator('.count')).toBeVisible();
  await expect(page.locator('.count strong')).toHaveText('60%');
  await tabTo(page, page.locator('summary', { hasText: 'Kubernetes' }));
  await page.keyboard.press('Enter');
  await expect(page.locator('mark', { hasText: 'Kubernetes' })).toBeVisible();
  await tabTo(page, page.getByLabel('Company'));
  await page.keyboard.type('Acme');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Saved to History.')).toBeVisible();
  expect(requests).toEqual([]);
});
