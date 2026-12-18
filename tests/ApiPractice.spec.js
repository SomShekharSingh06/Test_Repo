import { test, expect } from '@playwright/test';

test('Lets test our knowledge', async ({ request }) => {
    const response = await request.get('https://api.demoblaze.com/entries');
    const body = await response.json();

    const devices = body.Items;
    // console.log(`Total number of devices found there are ${devices.length}`);

    const targetDevice = devices.find(item => item.title === 'Samsung galaxy s6')
    expect(targetDevice).toBeDefined();

})

test('POST method call : ', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        headers: {
            "Content-Type": "application/json",
            Accept: 'application/json'
        },
        data: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    });

    console.log(await response.json());

    expect(response.status()).toBe(200);
    expect.soft(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();




})

test('Posting to demoblaze',async({request})=>{
    const response = await request.post('https://api.demoblaze.com/addtocart',{
        data : {"id":"c892b9a2-a7ee-c839-4606-056dc134189a","cookie":"user=74206c64-7804-28a6-bc0a-e47131fced70","prod_id":1,"flag":false}  
    });

    // console.log(await response.json());
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

})
test("Get request",async({request})=>{
    const response = await request.get('https://restful-booker.herokuapp.com/booking/14');

    console.log(await response.json());
})

test("Testing PATCH request",async({request})=>{
    const response = await request.patch('https://restful-booker.herokuapp.com/booking/14',{
        headers:{
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data:{
            "firstname": "Morgan",
            "lastname": "Dexter"
        }
    })

    expect(response.status()).toBe(200);
    expect((await response.json()).firstname).toEqual('Morgan');
})

test("Finally , delete request",async({request})=>{
    const response = await request.delete('https://restful-booker.herokuapp.com/booking/6',{
        headers:{
            Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
            cookie:"token=abc123",
            'Content-Type' : 'application/json'
        }
        
    });
    expect(response.status()).toBe(201);
    
})