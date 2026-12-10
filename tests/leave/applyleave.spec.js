import { test, expect } from '@playwright/test';

test('apply leave with valid details', async ({ page }) => {
  const startDay = 22 + (Date.now() % 8);
  const endDay = startDay + 1;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();
  await page.getByRole('link', { name: 'Leave' }).click();
  await page.getByRole('link', { name: 'Apply' }).click();

  await expect(page).toHaveURL(/leave\/applyLeave$/);
  await page.locator('.oxd-select-text').nth(0).click();
  await page.getByRole('option', { name: 'CAN - Personal' }).click();

  const dateInputs = page.locator('input[placeholder="yyyy-dd-mm"]');
  await dateInputs.nth(0).fill(`2026-${startDay}-12`);
  await dateInputs.nth(1).fill('');
  await dateInputs.nth(1).fill(`2026-${endDay}-12`);
  await page.locator('form textarea').fill('Dummy leave request');

  await page.getByRole('button', { name: 'Apply' }).click();
  await page.waitForTimeout(1500);
  const partialDays = page.locator('.oxd-input-group')
    .filter({ hasText: 'Partial Days' })
    .locator('.oxd-select-text');
  await partialDays.click({ force: true });
  await page.getByRole('option', { name: 'All Days' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.waitForTimeout(1500);

  const duration = page.locator('.oxd-input-group')
    .filter({ hasText: 'Duration' })
    .locator('.oxd-select-text');
  await duration.click({ force: true });
  await page.getByRole('option', { name: 'Half Day - Morning' }).click();
  await page.getByRole('button', { name: 'Apply' }).click();

  //await expect(page.getByText('Successfully Saved')).toBeVisible();
});
