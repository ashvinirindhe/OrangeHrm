import {test, expect} from '@playwright/test';

import {faker} from '@faker-js/faker';


test('test', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/tables');
    await expect (page.locator('//div[@class="example"]/h3')).toBeVisible();
    await expect (page.locator('//table[@id="table1"]/tbody/tr/td[text()="Smith"]/../td[4]')).toBeVisible();
    await page.locator('//table[@id="table2"]/tbody/tr/td[text()="John"]/../td[3]').click();

})

////table[@id="table2"]/tbody/tr/td[text()="Bach"]/../td[4]

test('login form', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/large_form');
    await page.locator('//h3[text()="Large Form"]').isVisible();
    await page.locator('#first-name').fill(faker.person.firstName());
    await page.locator('#last-name').fill(faker.person.lastName());
    await page.locator('//input[@name="email"]').fill(faker.internet.email());
    await page.locator('//input[@name="password"]').fill(faker.internet.password({length: 10}));
    await page.getByRole('textbox', {name: 'Nickname (optional)'}).fill(faker.string.alpha());
    //await page.getByRole('Date', {name: 'Birthday'}).fill('1998-05-15');
    await page.locator('input[name="birthday"]').fill('1998-05-15');
    await page.locator('input[name="age"]').fill(faker.number.int({min: 18, max: 60}).toString());
    await page.locator('select[name="country"]').selectOption({label: 'India'});
    await page.locator('select[name="languages[]"]').selectOption({label: 'English'});
    await page.locator('textarea[name="bio"]').fill('I am a passionate learner interested in technology, software testing, and automation.');

    // await page.getByLabel('Preferences').check();
    // await page.getByLabel('Terms').check();
    // await expect(page.getByLabel('Preferences')).toBeChecked();
    // await expect(page.getByLabel('Terms')).toBeChecked();
    // await page.locator('input[type="checkbox"]').nth(0).check();
    // await page.locator('input[type="checkbox"]').nth(1).check();
    // await page.locator('button[type="submit"]').click();

})