import {test,expect} from "@playwright/test";

test("createLead", async({page}) =>{

await page.goto("https://login.salesforce.com");

await page.getByRole("link",{name:"Log In with Username"}).click();
await page.getByRole("textbox",{name:"Username"}).fill("ajenni.2730.3b46eb3453f2@agentforce.com");
await page.getByRole("button",{name:"Log In"}).click();
await page.getByRole("textbox",{name:"Password"}).fill("Mistikevin@1317");
await page.getByRole("button",{name:"Log In"}).click();

await page.waitForTimeout(30000);

await page.context().storageState({ path: "utils/sflogin.json"});
});