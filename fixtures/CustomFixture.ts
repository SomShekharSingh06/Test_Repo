import { test as baseTest } from 'playwright/test';

type MyFixtures = {
    fixture1: any;
};

export const test = baseTest.extend<MyFixtures>({
    fixture1: async ({}, use)=>{
        const fixture1 = "i am fixture1";
        console.log("Before part of fixture 1");
        await use(fixture1);
        console.log("After part of fixture 1");
    }
})
     
