import { test, expect } from '@playwright/test';
import workShiftData from '../../test-data/workshift.json';

test('add a work shift and verify entered details are visible', async ({ page }) => {
  const shiftName = `${workShiftData.shiftName} ${Date.now()}`;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Work Shifts' }).click();

  await expect(page).toHaveURL(/admin\/workShift$/);
  await page.getByRole('button', { name: 'Add' }).click();

  const formInputs = page.locator('form').locator('input');
  await formInputs.nth(0).fill(shiftName);
  await formInputs.nth(1).fill(workShiftData.fromTime);
  await formInputs.nth(2).fill(workShiftData.toTime);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page).toHaveURL(/admin\/workShift$/);

  const workShiftRow = page.getByRole('row').filter({ hasText: shiftName });
  await expect(workShiftRow).toBeVisible();
  await expect(workShiftRow).toContainText(workShiftData.fromTime);
  await expect(workShiftRow).toContainText(workShiftData.toTime);
  await expect(workShiftRow).toContainText('8.00');
});

test('show required validation when shift name is blank', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Work Shifts' }).click();

  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page).toHaveURL(/admin\/saveWorkShifts$/);
  await expect(page.getByText('Required', { exact: true })).toBeVisible();
});
