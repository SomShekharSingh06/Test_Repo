import { test,expect} from "@playwright/test";
import { LoginPage } from "../pages/login";

import loginData from "../testdata/loginDatanew.json"

Object.values(loginData).forEach((data) => {
    if(!data.run){ return ;}

    test(`Login test for username : ${data.username}`,async ({page})=>{
        const login = new LoginPage(page);
    
    await login.Navigate();
    await login.Login(data.username , data.password);

    if(data.expected === "success"){
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }
    else{
        await expect(login.errorMessage).toBeVisible();
    }

    
   


    });
});




// test('Login to Saucedemo', async({page})=>{
//     const login = new LoginPage(page);
    
//     await login.Navigate();
//     // await login.Login("standard_user","secret_sauce");
//     // await login.Login(
//     //     loginData.validUser.username , 
//     //     loginData.validUser.password
//     // );
//     //Data extracted from json file.

//     //Invalid user

//     // await login.Login(
//     //     loginData.invalidUser.username,
//     //     loginData.validUser.password
//     // )

//     // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
//     // await expect(page).toHaveTitle("/Epic sadface/i");
//     await expect(login.errorMessage).toBeVisible();
    
// });