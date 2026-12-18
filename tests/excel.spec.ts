import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/login";
import { readExcel } from "../utils/Excelreader";
import path from 'path';

const testData = readExcel(path.join(__dirname, '../testdata/LoginExcel.xlsx'), 'LoginExcel');
console.log(`Rows loaded : ${testData}`);

for (const data of testData as any[]) {
    if (data.run !== true) continue;    //in csv pass data.run == "true" in excel pass the value itself to save yousefl from error for boolean values


    test(`Login test for ${data.username}`, async ({ page }) => {
        const login = new LoginPage(page);
        await login.Navigate();
        await login.Login(data.username, data.password);

        if (data.expected === "success") {
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }
        else {
            await expect(login.errorMessage).toBeVisible();
        }


    })
}
