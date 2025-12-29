import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:35040/');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('schavan');
  await page.getByRole('textbox', { name: 'Password:' }).click({
    modifiers: ['Shift']
  });
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Sid@7045');
  await page.getByRole('button', { name: 'Log In3' }).click();
  await page.getByRole('link', { name: 'Services' }).click();
  await page.getByRole('link', { name: 'Edit' }).first().click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('LOTO');
  await page.locator('#ServiceAreaId').selectOption('2');
  await page.locator('#ServiceAreaId').selectOption('1');
  await page.getByRole('button', { name: 'Save3' }).click();
  await page.getByRole('link', { name: 'Add +' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Description' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('Test');
  await page.locator('#ServiceAreaId').selectOption('2');
  await page.getByText('Name Description Service Area').click();
  await page.getByRole('checkbox', { name: 'Active' }).check();
  await page.getByRole('button', { name: 'Save3' }).click();
  await page.getByRole('link', { name: 'Service Areas' }).click();
  await page.getByRole('link', { name: 'Add +' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Description' }).click({
    modifiers: ['Shift']
  });
  await page.getByRole('textbox', { name: 'Description' }).click();
  await page.getByRole('textbox', { name: 'Description' }).fill('Test');
  await page.getByText('Name Description Active Save').click();
  await page.getByRole('checkbox', { name: 'Active' }).check();
  await page.getByRole('button', { name: 'Save3' }).click();
  await page.getByRole('link', { name: 'Edit' }).nth(3).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Test1');
  await page.getByRole('button', { name: 'Save3' }).click();
});