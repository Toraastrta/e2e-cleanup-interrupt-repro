import { test } from 'e2e';

test.beforeEach(async ({ request }) => {
  await request.post('/order');
});

test.afterEach(async ({ request }) => {
  await request.delete('/order');
});

test('long checkout', async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_000));
});
