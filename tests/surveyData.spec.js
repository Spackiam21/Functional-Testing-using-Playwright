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

  await page.locator('#SurveyAnalystNameWildcard_WCC').selectOption('x%');
  await page.locator('#SurveyAnalystNameWildcard').fill('Test');

  await page.locator('#SurveyStartDateTime').fill('2025-12-09');
  await page.locator('#SurveyEndDateTime').fill('2025-12-10');

  await page.locator('#SurveyClientIdWildcard_WCC').selectOption('x%');
  await page.locator('#SurveyClientIdWildcard').fill('Test');

  await page.locator('#SurveyProjectIdWildcard_WCC').selectOption('x%');
  await page.locator('#SurveyProjectIdWildcard').fill('Test');

  await page.locator('#LocationWildcard_WCC').selectOption('x');
  await page.locator('#LocationWildcard').fill('Test');

  await page.locator('#PhaseWorkAreaWildcard_WCC').selectOption('x%');
  await page.locator('#PhaseWorkAreaWildcard').fill('Test');

  await page.locator('#LoggedInSelection').selectOption('F');
  await page.locator('#ReconciledSelection').selectOption('T');
  await page.locator('#OneLinePerSurvey').selectOption('T');

  await page.getByRole('link', { name: 'Survey Designs' }).click();

  await page.waitForLoadState('networkidle');
});
