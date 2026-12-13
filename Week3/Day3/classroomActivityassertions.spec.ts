
import {chromium,test,expect} from "@playwright/test";
test('Learn Assertions', async ({page}) => {
await page.goto('https://leafground.com/input.xhtml')
await expect(page.getByRole('textbox',{name:'Disabled'})).toBeDisabled();
await expect(page.getByRole('textbox',{name:'Username'})).toBeEditable();
await page.getByRole('textbox',{name:'Username'}).fill('Jennifer');
await expect.soft(page.locator('input[value="Welcome"]')).toBeDisabled();
await expect(page.locator('input[value="Hello World"]')).toBeDisabled();
await page.locator('input[value="Hello World"]').fill('2027');
console.log("Assertion Successfull");
})


