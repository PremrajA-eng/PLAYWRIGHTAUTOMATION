const { test, expect }= require ('@playwright/test');


test('first testCase', async({browser})=>
{
const context = await browser.newContext();
const page=await context.newPage();
await page.goto("https://www.google.com/")
expect (page).toHaveTitle()
}) ;

test('page playwright test', async ({page })=>
    {
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")


});

test("checking fixture", async ({browser})=>{

const context=await browser.newContext();
const page =await context.newPage();
await page.goto("https:google.com");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
});

test( "rahul shetty login page" , async ({page})=>{

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("premraj");
await page.locator("#password").fill("learning");
await page.locator("[type='submit']").click();
console.log(await page.locator("[style='display: block;']").textContent());
await expect(await page.locator("[style='display: block;']")).toContainText("Incorrect username/password.");
})

test( "Success Login and check element present" , async ({page})=>{
const cardTitle =page.locator(".card-title a");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");
await page.locator("[type='submit']").click();
console.log(await cardTitle.first().textContent());
console.log(await cardTitle.nth(1).textContent());

const allTitles= await cardTitle.allTextContents();
console.log(allTitles);
})