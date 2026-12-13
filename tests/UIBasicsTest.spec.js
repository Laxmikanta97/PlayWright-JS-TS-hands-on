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
console.log(await cardTitle.first().textContent());
//console.log(await cardTitle.nth(1).textContent());
const allTitles = await cardTitle.allTextContents();
console.log(allTitles);

});

//this is to handle dropdown,radio button and checkbox
test('UI controls',async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userNmae = page.locator('#username');
//const submitButton = page.locator("[type ='submit']");
const dropdown = page.locator("select.form-control");
const docuementLink = page.locator("[href*='documents-request']");
await dropdown.selectOption("Consultant");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").click();
await expect(page.locator("#terms").last()).toBeChecked();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms")).not.toBeChecked();
await expect(docuementLink).toHaveAttribute("class","blinkingText");

docuementLink.click();

await page.pause();

});

test.only('Childwindow handle',async ({browser})=>
{

const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const docuementLink = page.locator("[href*='documents-request']");
const [newPage] = await Promise.all(
    [
    context.waitForEvent('page'), //listening for any new pages pending,rejected,fullfilled
    docuementLink.click()
    ]);

const text = await newPage.locator(".red").textContent();
console.log(text);
const arrayText = text.split("@")
console.log(arrayText)
const domain = arrayText[1].split(" ")[0]
//console.log(domain);
await page.locator("#username").fill(domain);
await page.pause();
console.log(await page.locator("#username").inputValue());


});


