import {chromium, test,expect } from "@playwright/test";

test('Launch browser' ,async () => {

    let browser=await chromium.launch ({headless:false});

    let context=await browser.newContext();

    let page=await context.newPage();
    await page.goto("https://www.amazon.in/");
    await expect(page).toHaveTitle(/Amazon/);
    await page.waitForTimeout(3000);
    await browser.close();
    
}
)


 