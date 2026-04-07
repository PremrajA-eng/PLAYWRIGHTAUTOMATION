import{test,expect} from '@playwright/test';

test("Testing website", async ({page})=>{

const cardTitle =page.locator(".card-title a");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");
const dropdown=page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
await expect(page.locator(".radiotextsty").last()).toBeChecked();

await page.locator("#terms").click();
expect(page.locator("#terms").isChecked()).toBeTruthy();

await page.pause();
await page.locator("[type='submit']").click();
})

test("checking blinking Link", async ({browser})=>{
     const context=await browser.newContext();
     const page =await context.newPage()  // नवीन पेजसाठी ब्राउझर आणि कॉन्टेक्स्ट घेतला आहे.    
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const documentLink=page.locator("[href*='documents-request']");
await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");

const [newPage]=await Promise.all(
[
    context.waitForEvent('page'),  // listen for any new page pending , rejected , fulfilled
    documentLink.click(),
])                                  // newPage is open

 const text = await newPage.locator(".red").textContent();
 console.log("**********"+text+"**********");

})