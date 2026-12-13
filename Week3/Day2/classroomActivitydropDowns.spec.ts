import { test, expect } from '@playwright/test';
test("Learn Dropdowns",async({page})=> {
    await page.goto('https://leaftaps.com/opentaps/control/main')
    await page.locator('//form[@id="login"]//input[@id="username"]').fill('demosalesmanager');
    await page.locator('//form[@id="login"]//input[@id="password"]').fill('crmsfa');
    await page.locator('//input[@class= "decorativeSubmit"]').click();
    await page.getByText('CRM/SFA').click();
    await page.getByRole('link', { name: 'Leads'}).click();
    await page.getByRole('link', { name: 'Create Lead'}).click();
    await page.locator('#createLeadForm_industryEnumId').selectOption({index:3});
    let dropdown = page.locator ('#createLeadForm_industryEnumId > option');
    let count = await dropdown.count();
    console.log ("Number of options is the dropdown:", count);
    for (let i=0; i<count;i++) {
        let optionstext = await dropdown.nth(i).textContent();
        console.log(optionstext);
    }
    
    
    
    


}
)



