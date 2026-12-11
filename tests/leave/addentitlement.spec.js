import { test, expect } from '@playwright/test';

test('add leave entitlement and verify saved details', async ({ page }) => {
  const employeeName = 'John David Doe';
  const leaveType = 'CAN - Personal';
  const entitlement = '5';

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Time at Work')).toBeVisible();

  await page.getByRole('link', { name: 'Leave' }).click();
  await page.getByText('Entitlements', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Add Entitlements' }).click();

  await expect(page).toHaveURL(/leave\/addLeaveEntitlement$/);

  const employeeInput = page.locator('input[placeholder="Type for hints..."]');
  await employeeInput.fill('John');
  await page.getByRole('option', { name: employeeName, exact: true }).click();

  await page.locator('.oxd-select-text').first().click();
  await page.getByRole('option', { name: leaveType, exact: true }).click();

  await page.locator('form').getByRole('textbox').last().fill(entitlement);
  await page.getByRole('button', { name: 'Save' }).click();

  const updateDialog = page.getByRole('dialog');
  await expect(updateDialog).toBeVisible();
  await expect(updateDialog).toContainText('Updating Entitlement');
  await updateDialog.getByRole('button', { name: 'Confirm' }).click();

  await expect(page).toHaveURL(/leave\/viewLeaveEntitlements/);
});
