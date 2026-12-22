import { test, expect } from '@playwright/test';
import textBoxData from '../test-data/text-box.json';

test('submit text box form and verify entered details', async ({ page }) => {
  const { fullName, email, currentAddress, permanentAddress } = textBoxData;

  await page.goto('https://demoqa.com/text-box');

  await page.getByRole('textbox', { name: 'Full Name' }).fill(fullName);
  await page.getByPlaceholder('name@example.com').fill(email);
  await page.getByRole('textbox', { name: 'Current Address' }).fill(currentAddress);
  await page.locator('#permanentAddress').fill(permanentAddress);

  await page.getByRole('button', { name: 'Submit' }).click();

  const output = page.locator('#output');
  await expect(output).toContainText(`Name:${fullName}`);
  await expect(output).toContainText(`Email:${email}`);
  await expect(output).toContainText(`Current Address :${currentAddress}`);
  await expect(output).toContainText(`Permananet Address :${permanentAddress}`);
});

