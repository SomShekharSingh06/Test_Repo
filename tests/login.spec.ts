import {test,expect,Locator} from '@playwright/test';

test("Login into Saucedemo", async({page})=>{
    await page.goto("https://www.saucedemo.com/");

    //login 

    const Username:Locator = page.getByPlaceholder('Username');
    Username.fill("standard_user");

    const Password:Locator = page.locator('#password');
    Password.fill("secret_sauce");

    const Loginbtn:Locator = page.getByRole('button',{name:'Login'});
    Loginbtn.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});