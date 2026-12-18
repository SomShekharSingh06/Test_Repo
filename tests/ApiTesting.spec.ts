import { test, expect, request, APIRequestContext } from '@playwright/test';

let context: APIRequestContext;

test.beforeAll('Defining context for all API calls ', async () => {
    context = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com",
        extraHTTPHeaders: {
            Accept: 'application/json'
        }
    })
})

test.afterAll(async () => {
    await context.dispose();
});

test('APi Test 1', async () => {
    const repsonse = await context.get('/booking/6');
    console.log(await repsonse.json())
})

test('API test using get direct', async () => {
    const repsonse = await context.get("/booking/6");
    const body = await repsonse.json();

    expect.soft(body).toMatchObject({
        firstname: 'Susan1',
        lastname: 'Wilson',
        totalprice: 844,
        depositpaid: true,
        bookingdates: { checkin: '2019-08-19', checkout: '2020-06-19' },
        additionalneeds: 'Breakfast'
    })
    // expect(await repsonse.ok()).toBeTruthy()
    expect((await repsonse.json()).firstname).toBe('Susan');

});

test('API test using get data using params', async () => {
    const repsonse = await context.get("/booking", {
        params: {
            firstname: "John",
            lastname: "Smith"
        }
    });
    const body = await repsonse.json()
    console.log("Actual url called :", repsonse.url());
    console.log("Filtered results", body);

    

})

