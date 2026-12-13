const {test,expect} = require('@playwright/test');

test('Browser context validation error login',async ({page})=>
{
// Test implementation here
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("#login").click();
//await page.waitForLoadState('networkidle'); ---one way to wait for the page to load
await page.locator(".card-body b").nth(0).waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);


});