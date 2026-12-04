import {test, expect} from '@playwright/test';

test('Verify login functionality', async ({page}) => {

    //launch url
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //enter username and password using basic locator
    await page.locator('//input[@name="username"]').fill(process.env.APP_USERNAME);
    await page.locator('//input[@type="password"]').fill(process.env.APP_PASSWORD);
    //click login
    //used type locator
    await page.locator('//button[text()=" Login "]').click()
    await expect(page.locator('//a[@href="/web/index.php/dashboard/index"]')).toBeVisible();

})


test('Open Add Job Title Page', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('//input[@name="username"]').fill(process.env.APP_USERNAME);
    await page.locator('//input[@type="password"]').fill(process.env.APP_PASSWORD);
    await page.locator('//button[text()=" Login "]').click();
    //indexing locator used
    await expect(page.locator('(//div[@class="orangehrm-dashboard-widget-name"])[1]')).toBeVisible();
    await page.locator('//a[@href="/web/index.php/admin/viewAdminModule"]').click();
    await page.getByText('job').click();
    await page.locator('//a[text()="Job Titles"]').click();
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle');
})


