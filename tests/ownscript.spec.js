import {test, expect} from '@playwright/test';

import { faker } from '@faker-js/faker';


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


test('Verify Add Job Title Functionality', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('//input[@name="username"]').fill(process.env.APP_USERNAME);
    await page.locator('//input[@type="password"]').fill(process.env.APP_PASSWORD);
    await page.locator('//button[text()=" Login "]').click();
    await expect(page.locator('//span[text()="Dashboard"]')).toBeVisible();
    await page.locator('//a[@href="/web/index.php/admin/viewAdminModule"]').click();
    await page.getByText('job').click();
    await page.locator('//a[text()="Job Titles"]').click();
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveJobTitle');
    await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill(faker.person.jobTitle());
    //await page.locator('//input[@class="oxd-input oxd-input--active oxd-input--error"]').fill('Software Tester1');
    //await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill('Software Tester 1');
    await page.locator('//textarea[@placeholder="Type description here"]').fill(faker.person.jobDescriptor());
    //await page.locator('//textarea[@placeholder="Type description here"]').fill("Pune Maharashtra");
    await page.locator('//button[@type="submit"]').click();

})
