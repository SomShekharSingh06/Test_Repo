import { test } from '@playwright/test';

test('Testing the URL env',async({page})=>{
    await page.goto(process.env.URL);
    console.log(process.env.URL);
}) 

test.skip("UI Test to check that item added in cart", async({page})=>{
    
   
    await page.goto(process.env.URL);
    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.getByRole('textbox', { name: 'Username:' }).fill("SomThakur");
    await page.getByRole('textbox', { name: 'Password:' }).click("SomThakur");
    await page.getByRole('button', { name: 'Sign up' }).click()
    await page.getByRole('button', { name: 'Sign up' }).press("Enter")

    await page.locator('#login2').click();
    await page.locator('#loginusername').fill("SomThakur");
    await page.locator('#loginpassword').fill("SomThakur");
    await page.getByRole('button', { name: 'Log in' }).click();



    
})