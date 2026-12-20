import {test} from '../fixtures/CustomFixture';

test("Practice test 1", async ({fixture1})=>{
    console.log("This is my first test case");
    console.log(fixture1);
})

test("Practice test 2", async ({fixture1})=>{
    console.log("This is my second test case");
    console.log(fixture1);

})