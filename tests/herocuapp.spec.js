import {test, expect} from '@playwright/test';

test('test', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/tables');
    await expect (page.locator('//div[@class="example"]/h3')).toBeVisible();
    await expect (page.locator('//table[@id="table1"]/tbody/tr/td[text()="Smith"]/../td[4]')).toBeVisible();

    await page.locator('//table[@id="table2"]/tbody/tr/td[text()="John"]/../td[3]').click();


})

////table[@id="table2"]/tbody/tr/td[text()="Bach"]/../td[4]