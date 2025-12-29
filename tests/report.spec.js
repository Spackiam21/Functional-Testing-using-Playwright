import { test } from '@playwright/test';

test('report filter flow', async ({ page }) => {
  await page.goto('http://localhost:35040/');

  // Login
  await page.getByRole('textbox', { name: 'Username:' }).fill('schavan');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Sid@7045');
  await page.getByRole('button', { name: 'Log In3' }).click();

  // Wait until landing page loads
  await page.waitForURL(/\/Report/);

  // Select ReportType
  await page.locator('select[name="ReportType"]').selectOption('21');

  // Wait until ClientId is populated
  await page.waitForFunction(() => {
    const s = document.querySelector('select[name="ClientId"]');
    return s && s.options.length > 1;
  });

  await page.locator('select[name="ClientId"]').selectOption('4850');

  // Wait until SiteId is populated
  await page.waitForFunction(() => {
    const s = document.querySelector('select[name="SiteId"]');
    return s && s.options.length > 1;
  });

  await page.locator('select[name="SiteId"]').selectOption(
    '065a4d25-5cb2-4547-b2d1-aa1c44ebaac6'
  );

  // Wait until ReportId is populated
  await page.waitForFunction(() => {
    const s = document.querySelector('select[name="ReportId"]');
    return s && s.options.length > 1;
  });

  await page.locator('select[name="ReportId"]').selectOption('21');

  // Optional: small wait to ensure final state settles
  await page.waitForTimeout(1000);
});
