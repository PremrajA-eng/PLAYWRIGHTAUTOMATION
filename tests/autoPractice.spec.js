import{test,expect} from '@playwright/test';

test.only("Login to Automation practice page", async ({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/");
await page.locator("#userEmail").fill("arupremraj@gmail.com");
await page.locator("#userPassword").fill("Prem@2625");
await page.pause();
await page.locator("#login").click();
/*const NewPage2=await Promise.all([
    context.newPage('page'),
    page.locator("#login").click(),
]) 
const elementText=await NewPage2.locator("//b[normalize-space()='ADIDAS ORIGINAL']").textContent();*/
const elementText= await page.locator("//b[normalize-space()='ADIDAS ORIGINAL']").textContent();
console.log(elementText);
});


test.only("Login to Automation practice page", async ({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/");
await page.locator("#userEmail").fill("arupremraj@gmail.com");
await page.locator("#userPassword").fill("Prem@2625");
await page.pause();
await page.locator("#login").click();
/*const NewPage2=await Promise.all([
    context.newPage('page'),
    page.locator("#login").click(),
]) 
const elementText=await NewPage2.locator("//b[normalize-space()='ADIDAS ORIGINAL']").textContent();*/
const elementText= await page.locator("//b[normalize-space()='ADIDAS ORIGINAL']").textContent();
console.log(elementText);
})