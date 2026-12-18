import { test,Page,Locator, expect } from "@playwright/test";
import { LoginPage } from "../pages/login";
import loginData from "../testdata/loginData.json";

test('Login to Saucedemo', async({page})=>{
    const login = new LoginPage(page);
    
    await login.Navigate();
    // await login.Login("standard_user","secret_sauce");
    // await login.Login(
    //     loginData.validUser.username , 
    //     loginData.validUser.password
    // );
    //Data extracted from json file.

    //Invalid user
 //Directly reading content from .json file if the file is in a form of 
    await login.Login(
        loginData.invalidUser.username,
        loginData.validUser.password
    )

    // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    // await expect(page).toHaveTitle("/Epic sadface/i");
    await expect(login.errorMessage).toBeVisible();
    
});