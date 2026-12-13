const {test, expect}= require('@playwright/test');

test('Browser context playwright test',async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');
const password = page.locator("[type ='password']");
const submitButton = page.locator("[type ='submit']");
const cardTitle = page.locator(".card-body a");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect (page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("rahulshetty");
await password.fill("Learning@830$3mK2");
await submitButton.click();
console.log(await page.locator("[style*='block']").textContent());
await expect (page.locator("[style*='block']")).toContainText('Incorrect');

//positive scenario
await userName.fill("");
await userName.fill("rahulshettyacademy");
await submitButton.click();
//console.log(await cardTitle.first().textContent());
//console.log(await cardTitle.nth(1).textContent());
const allTitles = await cardTitle.allTextContents();
console.log(allTitles);
});

test('Page playwright test',async ({page})=>
{
await page.goto("https://opensource-demo.orangehrmlive.com/");
});

