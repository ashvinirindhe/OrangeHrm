import { test, expect } from "@playwright/test";
const searchdata = {
  search1: { searchtext: "iphone 14 pro max" },
  search2: { searchtext: "samsung galaxy s23 ultra" },
  search3: { searchtext: "oneplus 11" }
};

for (let data in searchdata) {
  test(`Search for product: ${searchdata[data].searchtext}`, async ({ page }) => {
    await page.goto("https://www.flipkart.com/");
    await page.getByRole("textbox", { name: "Search for products, brands and more" }).click();
    await page.getByRole("textbox", { name: "Search for products, brands and more" }).fill(searchdata[data].searchtext);
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.locator('//span[@class="_Omnvo"]')).toBeVisible();
  });
}