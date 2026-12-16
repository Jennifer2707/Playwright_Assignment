import {test} from '@playwright/test'
test ('Handling single windows', async({page,context})=>
{
    await page.goto ("https://www.leafground.com/window.xhtml")
    let childWindowsPromise = context.waitForEvent('page')
    await page.locator("//button[@id='j_idt88:new']").click()
    let childPage = await childWindowsPromise
    await childPage.locator("//input[@id='email']").fill("@gmail.com")
    let childPageUrl = childPage.url()
    console.log(childPageUrl)
    let childPageTitle = await childPage.title()
    console.log(childPageTitle);
}
)

