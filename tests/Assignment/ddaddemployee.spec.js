import { test, expect } from "@playwright/test";

//import { faker } from "@faker-js/faker";

const employeedetails = {
  emp1: { firstname: "Ashvini", lastname: "Patil" },
  emp2: { firstname: "Rohit", lastname: "Kumar" },
  emp3: { firstname: "Anup", lastname: "Solanki" },
};

for (let data in employeedetails) {
  test(`Add employee with basic details: ${employeedetails[data].firstname} ${employeedetails[data].lastname}`, async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",);
    await page.getByRole("textbox", { name: "Username" }).click();
    await page.getByRole("textbox", { name: "Username" }).fill(process.env.APP_USERNAME);
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill(process.env.APP_PASSWORD);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();

    await page.getByRole("link", { name: "PIM" }).click();
    await page.getByRole("link", { name: "Add Employee" }).click();

    await page.getByRole("textbox", { name: "First Name" }).click();
    await page.getByRole("textbox", { name: "First Name" }).fill(employeedetails[data].firstname);
    await page.getByRole("textbox", { name: "Last Name" }).click();
    await page.getByRole("textbox", { name: "Last Name" }).fill(employeedetails[data].lastname);
    await page.getByRole("button", { name: "Save" }).click();

    //await expect(page.getByRole("heading", { name: "Personal Details" }),).toBeVisible();
    await expect(page.locator('//h6[@class="oxd-text oxd-text--h6 --strong"]')).toBeVisible();
  });
}
