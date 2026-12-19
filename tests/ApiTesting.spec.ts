import { test, expect, APIRequestContext } from '@playwright/test';

let context: APIRequestContext;
let bookingId: number;

test.beforeAll(async ({ playwright }) => {           // 🎯 worker-scoped fixture
  context = await playwright.request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders: { Accept: 'application/json' },
  });
  // 🎯 OUR data, OUR id — immune to strangers
  const res = await context.post('/booking', {
    data: {
      firstname: 'Som', lastname: 'Singh', totalprice: 111, depositpaid: true,
      bookingdates: { checkin: '2026-01-01', checkout: '2026-01-02' },
      additionalneeds: 'Breakfast',
    },
  });
  bookingId = (await res.json()).bookingid;
});

test.afterAll(async () => { await context.dispose(); });  // 🎯 no memory leak

test('get our own booking', async () => {
  const res = await context.get(`/booking/${bookingId}`);
  expect(res.status()).toBe(200);
  expect(await res.json()).toMatchObject({ firstname: 'Som', lastname: 'Singh', totalprice: 111 });
  console.log('All tests passed');
});