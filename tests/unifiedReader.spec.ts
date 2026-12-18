import { expect,test } from "@playwright/test"; 
import { readData } from "../utils/unifiedDataReader";
import { LoginPage } from "../pages/login";

const data = readData("./testdata/loginData.csv");  //common function call to check for the data as per the file.

test.describe(`Starting to read data by file type`, ()=>{

    for (const item of data){
       

        test(`Login test for ${item.username}`, async({page})=>{

             test.skip(item.run !=="yes","The RUN flag is set to No");

            const login = new LoginPage(page);

            await test.step('Login into Saucedemo',async()=>{
                await login.Navigate();
                await login.Login(item.username, item.password);

            });

            await test.step('Checking assertions', async()=>{
                if(item.expected==="success"){
                    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
                }else{
                    await expect(login.errorMessage).toBeVisible();
                }
            });
        });
    };
});