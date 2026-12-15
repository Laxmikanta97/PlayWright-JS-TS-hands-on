const {test,expect} = require('@playwright/test');

test.only('Browser context validation error login',async ({page})=>
{
const productName = 'ZARA COAT 3';
const products = page.locator(".card-body");
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("#login").click();
await page.waitForLoadState('networkidle'); //---one way to wait for the page to load
//await page.locator(".card-body b").nth(0).waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log(titles);
const count = await products.count();
for (let i = 0; i < count; ++i) {
   if(await products.nth(i).locator("b").textContent() === productName)
   {
    await products.nth(i).locator("text= Add To Cart").click();
    break;
   }
    
}
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
await page.locator("text=Checkout").click();
await page.locator("[placeholder*='Country']").pressSequentially("Ind",{delay:100}); 
const dropdown = page.locator(".ta-results");
await dropdown.waitFor();
const optionsCount = await dropdown.locator("button").count();
for (let i = 0; i < optionsCount; ++i) {
     const text = await dropdown.locator("button").nth(i).textContent();
     if (text === " India") {
        await dropdown.locator("button").nth(i).click();
        break;
     }
    
}
expect(page.locator(".user__name [type='text']").first()).toHaveText("anshika@gmail.com");
await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
await page.pause();
console.log(orderId);

});