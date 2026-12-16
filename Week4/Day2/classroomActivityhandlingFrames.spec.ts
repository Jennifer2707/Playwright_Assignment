import {test} from '@playwright/test'
test ('Handling Frames', async({page})=>{
page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
page.on('dialog' ,async(alerts)=>
{
    await alerts.accept()
})
let frame = page.frameLocator("//iframe[@id='iframeResult']")
await frame.locator("//button[text()='Try it']").click()
let text = await frame.locator("//p[@id='demo']").innerText()
console.log(text)
})

