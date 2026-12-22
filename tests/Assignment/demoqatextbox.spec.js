import { test, expect } from "@playwright/test";

import { faker } from "@faker-js/faker";

const formdata = {
  fullName: faker.person.fullName(),
  email: faker.internet.email(),
  currentAddress: faker.location.streetAddress(),
  permanentAddress: faker.location.streetAddress(),
};

for (let i = 1; i <= 5; i ++) {
  test(`submit text box form and verify entered details ${i}`, async ({ page }) => {
    await page.goto("https://demoqa.com/text-box");

    await page.getByRole("textbox", { name: "Full Name" }).fill(formdata.fullName);
    await page.getByPlaceholder("name@example.com").fill(formdata.email);
    await page.getByRole("textbox", { name: "Current Address" }).fill(formdata.currentAddress);
    await page.locator("#permanentAddress").fill(formdata.permanentAddress);

    await page.getByRole("button", { name: "Submit" }).click();

    const output = page.locator("#output");
    await expect(output).toContainText(`Name:${formdata.fullName}`);
    await expect(output).toContainText(`Email:${formdata.email}`);
    await expect(output).toContainText(`Current Address :${formdata.currentAddress}`);
    await expect(output).toContainText(`Permananet Address :${formdata.permanentAddress}`);
  })
}
