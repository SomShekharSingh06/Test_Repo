import {test,expect} from '@playwright/test';
import path from 'path';
import { LoginPage } from '../pages/login';
import {readCSV} from '../utils/csvreader';

const testData = readCSV(path.join(__dirname,'../testdata/loginData.csv'));
console.log('Rows loaded:', testData);

testData.forEach((data:any) =>{
    if(data.run !== "true") return;

    test(`Login Test - ${data.username}`, async ({page})=>{
        const login = new LoginPage(page);
        //steps

        await login.Navigate();

        await login.Login(data.username, data.password);

        if(data.expected == 'success'){
         await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }else{
            await expect(login.errorMessage).toBeVisible();
        }

    });
});