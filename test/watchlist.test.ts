import test from 'node:test';
import assert from 'node:assert/strict';
import { compileWatchlist } from '../src/services/logging.js';

test('compileWatchlist yields entries with aliases', async () => {
  const data = await compileWatchlist();
  assert.ok(data.length >= 2, 'baseline should include at least two entries');
  assert.equal(typeof data[0].alias, 'string');
});
