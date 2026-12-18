import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reading } from '../src/lib/reading.ts';
import { zonedToUtc } from '../src/lib/jyotish.ts';

const birth = zonedToUtc('1990-05-10', '10:00', 'Asia/Kolkata');
const now = new Date('2026-12-18T00:00:00Z');

test('marriage is read from the 7th house counted from the Lagna', () => {
  const r = reading(birth, { lat: 28.61, lon: 77.21 }, 'marriage-delay', now);
  assert.equal(r.first, 2); // Mithuna
  assert.deepEqual(r.houses, [{ n: 7, sign: 8, lord: 'Ju', lordHouse: 1, lordSign: 2, occupants: [] }]);
  assert.equal(r.dasha?.key, 'Me');
});

test('without a birth time the houses are counted from the Moon', () => {
  const r = reading(birth, null, 'career-problem', now);
  assert.equal(r.fromLagna, false);
  assert.equal(r.first, r.moon.rashi);
  assert.deepEqual(r.houses.map((h) => h.n), [10, 6]);
});
