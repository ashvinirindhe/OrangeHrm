import { test, expect } from '@playwright/test';

test('add a job category and verify it is visible', async ({ page }) => {
  const jobCategory = `Finance & Accounting ${Date.now()}`;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Job Categories' }).click();

  await expect(page).toHaveURL(/admin\/jobCategory$/);
  await page.getByRole('button', { name: 'Add' }).click();
  await page.locator('form').getByRole('textbox').fill(jobCategory);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page).toHaveURL(/admin\/jobCategory$/);
  await expect(page.getByText(jobCategory, { exact: true })).toBeVisible();
});

test('show required validation when job category name is blank', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Job Categories' }).click();

  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page).toHaveURL(/admin\/saveJobCategory$/);
  await expect(page.getByText('Required', { exact: true })).toBeVisible();
});
