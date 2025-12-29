import { test, expect } from '@playwright/test';

test('Survey Data flow', async ({ page }) => {
  await page.goto('http://localhost:35040/');

  await page.getByRole('textbox', { name: 'Username:' }).fill('schavan');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Sid@7045');
  await page.getByRole('button', { name: 'Log In3' }).click();

  // Wait for post-login page
  await page.waitForLoadState('networkidle');

  // Navigate using UI ONLY
  await page.getByRole('link', { name: 'Survey Data' }).click();

  await page.waitForLoadState('networkidle');

  // DO NOT use page.goto here
  await page.locator('select[name="ReportType"]').selectOption('14');
  await page.locator('select[name="ClientId"]').selectOption('010460');
  await page.locator('select[name="ProjectId"]').selectOption('201610200');
  await page.locator('select[name="SiteId"]').selectOption('ffc9ca66-4104-4f13-91a8-c204de7fb1fc');

  //  form submit + reload
  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.getByRole('button', { name: 'Show Surveys3' }).click()
  ]);

  await page.getByRole('link', { name: 'Edit' }).nth(1).click();
  await page.getByRole('button', { name: 'Edit' }).first().click();
  await page.getByRole('combobox').nth(2).selectOption('Field Blank');
  await page.getByRole('cell', { name: 'PCMC' }).first().click();
  await page.getByRole('button', { name: 'Close3' }).click();

  await page.getByRole('link', { name: 'Properties' }).first().click();
  await page.getByLabel('Site').selectOption('d1810cd1-95ed-4606-96df-fb1deb01e0e2');

  await page.locator('#StartDateString').click();
  await page.locator('#StartDateString').press('ArrowDown');
  await page.locator('#StartDateString').fill('2016-06-29T10:58:26');

  await page.getByRole('button', { name: 'Save3' }).click();

 await page.getByRole('link', { name: 'TEM' }).first().click();
  await page.getByRole('img', { name: 'Insert Row Below' }).click();
  await page.getByRole('spinbutton').click();
  await page.getByRole('spinbutton').fill('5');
  await page.getByRole('spinbutton').press('ArrowDown');
  await page.getByRole('spinbutton').fill('4');
  await page.getByRole('spinbutton').press('ArrowDown');
  await page.getByRole('spinbutton').fill('3');
  await page.getByRole('spinbutton').press('ArrowDown');
  await page.getByRole('spinbutton').fill('2');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
  });
  await page.getByRole('img', { name: 'Delete Row' }).click();
  await page.getByRole('button', { name: 'Save3' }).click();

  await page.waitForLoadState('networkidle');
});
