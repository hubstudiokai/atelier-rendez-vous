import assert from 'node:assert/strict';
import { test } from 'node:test';

test('runs where the bench says', () => {
  assert.equal(process.env.GITHUB_ACTIONS, undefined);
});
