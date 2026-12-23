import {test,expect} from '@playwright/test';
test ('Playwright special locatoers', async ({page}) =>{
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").check();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");

await page.getByPlaceholder("Password").fill("laxmikanta97");
await page.getByRole("button",{name:'Submit'}).click();
//await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
//5 seconds default timeout for expect assertions , we can override using {timeout: 10_000}
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10_000});
await page.getByRole("link",{name:'Shop'}).click();
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

});

test('Playwright test level timeout', async ({page}) =>{
test.setTimeout(6000);
const slowExpect = expect.configure({timeout: 9000}); 
page.setDefaultTimeout(9000);
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").check();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("laxmikanta97");
await page.getByRole("button",{name:'Submit'}).click();
//global-->test-->step
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();//step leve;
await page.getByRole("link",{name:'Shop'}).click();
await expect(page.locator(".my-4").first()).toHaveText("Shop Name");
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

});