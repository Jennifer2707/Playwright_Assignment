import {test,expect} from "@playwright/test"

test('Verify button interaction and text changes in frames and nested frames',async ({page}) => {

await page.goto('https://leafground.com/frame.xhtml')

let allFrame = page.frames()

let frameCount = allFrame.length

console.log(frameCount);

let frameref=page.frameLocator('//iframe[@src="default.xhtml"]')

await frameref.locator('#Click').click()

await expect(frameref.locator('#Click')).toHaveText('Hurray! You Clicked Me.');

let nestedFrame = page.frameLocator('[src="page.xhtml"]').frameLocator('#frame2')

await nestedFrame.locator('#Click').click()

await expect(nestedFrame.locator('#Click')).toHaveText('Hurray! You Clicked Me.');

})