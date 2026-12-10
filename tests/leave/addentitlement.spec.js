import { test, expect } from '@playwright/test';

test('add leave entitlement and verify saved details', async ({ page }) => {
  const employeeName = 'John123  Doe456';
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
  await page.getByRole('option', { name: employeeName }).click();

  await page.locator('.oxd-select-text').nth(0).click();
  await page.getByRole('option', { name: leaveType }).click();
  await page.locator('form').getByRole('textbox').last().fill(entitlement);
  await page.getByRole('button', { name: 'Save' }).click();

  const updateDialog = page.getByRole('dialog');
  await expect(updateDialog).toBeVisible();
  await expect(updateDialog).toContainText('Updating Entitlement');
  await updateDialog.getByRole('button', { name: 'Confirm' }).click();

  await expect(page).toHaveURL(/leave\/viewLeaveEntitlements/);

  const entitlementRow = page.getByRole('row').filter({ hasText: leaveType });
  await expect(entitlementRow).toBeVisible();
  await expect(entitlementRow).toContainText('Added');
  await expect(entitlementRow).toContainText('2026-01-01');
  await expect(entitlementRow).toContainText('2026-31-12');


  //await expect(page.locator('//div[@class="oxd-table-card"]')).toBeVisible();



});
