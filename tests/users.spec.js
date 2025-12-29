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
  await page.getByRole('link', { name: 'Users' }).click();
  await page.getByRole('link', { name: 'Update Credentials' }).first().click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@123');
  await page.getByRole('textbox', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Confirm' }).fill('Test@123');
  await page.getByRole('button', { name: 'Save3' }).click();
  await page.getByRole('link', { name: 'Add +' }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Test');
  await page.getByRole('textbox', { name: 'Phone' }).click();
  await page.getByRole('textbox', { name: 'Phone' }).fill('90009000');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@321');
  await page.getByRole('textbox', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Confirm' }).fill('Test@321');
  await page.getByRole('textbox', { name: 'Street 1' }).click();
  await page.getByRole('textbox', { name: 'Street 1' }).fill('test1');
  await page.getByRole('textbox', { name: 'Street 2' }).click();
  await page.getByRole('textbox', { name: 'Street 2' }).fill('test2');
  await page.getByText('Name Phone Username Password').click();
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('test');
  await page.getByLabel('State').selectOption('California');
  await page.getByRole('textbox', { name: 'Zip' }).click();
  await page.getByRole('textbox', { name: 'Zip' }).fill('900010');
  await page.getByRole('checkbox', { name: 'Active' }).check();
  await page.getByRole('textbox', { name: 'AARNumber' }).click();
  await page.getByRole('textbox', { name: 'AARNumber' }).fill('XXNXR EEP');
  await page.getByLabel('Limit To Client').selectOption('010563');
  await page.getByRole('button', { name: 'Save3' }).click();
});