import { test } from 'node:test';

test('waits for the bench, then fails', async () => {
  await new Promise((resolve) => setTimeout(resolve, 240000));
  throw new Error('The bench makes this check red.');
});
