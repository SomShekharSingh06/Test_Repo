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
        firstname: 'Mary',
        lastname: 'Jones',
        totalprice: 469,
        depositpaid: false,
        bookingdates: { checkin: '2016-06-15', checkout: '2026-01-04' },
        additionalneeds: 'Breakfast'
    })
    // expect(await repsonse.ok()).toBeTruthy()
    expect((await repsonse.json()).firstname).toBe('Mary');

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

