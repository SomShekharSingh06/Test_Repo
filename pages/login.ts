import {Page,Locator, expect} from '@playwright/test';

export class LoginPage{
    readonly page : Page;
    readonly username : Locator;
    readonly password : Locator;
    readonly loginBtn : Locator;
    readonly errorMessage : Locator; //To read errors from the json file when invalid user is invoked

    constructor(page:Page){
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginBtn = page.getByRole('button',{name:'Login'});
        this.errorMessage = page.locator('[data-test="error"]');
    }


    async Navigate(){
    await this.page.goto("https://www.saucedemo.com/");
    }

    async Login(userName:string , passWord:string){
        await this.username.fill(userName);
        await this.password.fill(passWord);
        await this.loginBtn.click();

    }



    // async verifyLogin(){
    //     await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // }


    

}




