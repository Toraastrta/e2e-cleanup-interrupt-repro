import { expect, test as base } from 'e2e';

const test = base.extend<{}, { tenant: string }>({
  tenant: [async ({}, use) => {
    await use('acme');
    let checks = 0;
    await expect.poll(() => ++checks, { intervals: [500] }).toBeGreaterThan(2);
    console.log('tenant deleted');
  }, { scope: 'worker' }],
});

test('fails', async ({ tenant }) => {
  throw new Error(`broken for ${tenant}`);
});
