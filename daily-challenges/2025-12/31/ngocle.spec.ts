import {test, expect} from "@playwright/test"

test("tes01", async({page}) => {
    const slowExpect = expect.configure({timeout: 30000});
    await page.goto('https://material.playwrightvn.com/');
    await page.locator(`//a[contains(@href, 'xpath-register')]`).click();
    await slowExpect(page.locator(`//h1[@id='self']`)).toContainText('User Registration');
    await page.close();
})

test("test02", async({page}) => {
    const softExpect = expect.configure({ timeout: 10000, soft: true });
    await page.goto('https://material.playwrightvn.com/');
    await page.locator(`//a[contains(@href, 'xpath-register')]`).click();
    await softExpect(page.locator(`//h1[@id='self']`)).toContainText('User Registration');
    await page.close();
})