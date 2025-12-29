import { test } from '@playwright/test';

test('client flow (stable)', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('http://localhost:35040/', { waitUntil: 'networkidle' });

  // ---------------- Login ----------------
  await page.getByRole('textbox', { name: 'Username:' }).fill('schavan');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Sid@7045');
  await page.getByRole('button', { name: 'Log In3' }).click();

  // ---------------- Clients ----------------
  await page.getByRole('link', { name: 'Clients' }).click();

  await page.getByRole('checkbox', { name: 'Inactive' }).check();
  await page.getByRole('checkbox', { name: 'Inactive' }).uncheck();
  await page.getByRole('checkbox', { name: 'Dormant' }).check();
  await page.getByRole('checkbox', { name: 'Dormant' }).uncheck();

  await page.locator('#searchKeyword').fill('bbb');

  await page.getByRole('heading', { name: 'BBB Test - Software Client' }).click();
  await page.getByRole('link', { name: 'Click To View' }).first().click();

  // STRICT MODE FIX: multiple Edit links
  await page.getByRole('link', { name: 'Edit' }).first().click();
  await page.getByRole('button', { name: 'Close3' }).click();

  // ---------------- Properties ----------------
  await page.getByRole('link', { name: 'Properties' }).first().click();
  await page.getByLabel('Project').selectOption('BBBTEST01');
  await page.getByLabel('Site').selectOption('93e48305-7004-4a13-8c49-03b67b802932');
  await page.getByLabel('Survey').selectOption('2004');

  // Dates (stable fill)
  await page.locator('#StartDateString').fill('2025-09-29T02:45');
  await page.locator('#EndDateString').fill('2025-09-30T02:45');

  await page.getByRole('button', { name: 'Cancel3' }).click();
  await page.getByRole('link', { name: 'Click To View' }).first().click();

  // ---------------- Tabs ----------------
  await page.getByRole('link', { name: 'AHERACrossPlatforms' }).click();
  await page.getByRole('link', { name: 'CSA' }).click();
  await page.getByRole('link', { name: 'EPDM Specifications' }).click();
  await page.getByRole('link', { name: 'Example Survey' }).click();
  await page.getByRole('link', { name: 'IAQ Walkthrough', exact: true }).click();
  await page.getByRole('link', { name: 'JobBox' }).click();
  await page.getByRole('link', { name: 'LOTO' }).click();
  await page.getByRole('link', { name: 'Map' }).click();
  await page.getByRole('link', { name: 'Mock OSHA' }).click();
  await page.getByRole('link', { name: 'Photos' }).click();
  await page.getByRole('link', { name: 'Playgrounds' }).click();
  await page.getByRole('link', { name: 'Prop Mgmt IAQ Walkthrough' }).click();
  await page.getByRole('link', { name: 'User Created Survey Definition' }).click();
  await page.getByRole('link', { name: 'Ventilation' }).click();

  // ---------------- Popup: View In Browser ----------------
  const [reportPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'View In Browser' }).first().click(),
  ]);

  await reportPage.waitForLoadState('domcontentloaded');
  await reportPage.close();

  // ---------------- Periodic Report (SAME PAGE) ----------------
 // ---------------- Periodic Report (same page) ----------------
await page.getByRole('link', { name: 'Periodic Report' }).nth(3).click();

// Handle optional alert
page.once('dialog', dialog => dialog.dismiss());

// Edit opens a modal / panel
await page.getByRole('link', { name: 'Edit' }).first().click();

// Close is a BUTTON (not a link)
await page.getByRole('button', { name: 'Close' }).click();

// ---------------- Back to Clients ----------------
await page.getByRole('link', { name: 'Clients' }).click();

// ---------------- Safe Close ----------------
if (!page.isClosed()) {
  await page.close();
}
});
