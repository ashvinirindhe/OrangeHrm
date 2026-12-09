import {test, expect} from '@playwright/test';

import {faker} from '@faker-js/faker';

test ('test', async ({page}) => {

    await page.goto('https://demoqa.com/automation-practice-form');
    await expect (page.getByText('Student Registration Form')).toBeVisible();
    await page.getByRole('textbox', {name: 'First Name'}).fill(faker.person.firstName());
    await page.getByRole('textbox', {name: 'Last Name'}).fill(faker.person.lastName());
    await page.getByPlaceholder('name@example.com').fill(faker.internet.email());
    //await page.getByLabel('Gender').first().check();
    await page.getByRole('radio', { name: 'Female' }).check();
    //await page.getByText('Mobile Number').fill(faker.phone.number());
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill(faker.phone.number());


})

//   await page.getByRole('textbox', { name: 'Mobile Number' }).click();
//   await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9087654398');