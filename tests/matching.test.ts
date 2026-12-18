import { test } from 'node:test';
import assert from 'node:assert/strict';
import { match, manglik, YONI_TABLE } from '../src/lib/matching.ts';
import { numbers } from '../src/lib/numerology.ts';

const mid = (nak: number) => (nak + 0.5) * (360 / 27);

test('the yoni table is symmetric with seven pairs of sworn enemies', () => {
  YONI_TABLE.forEach((row, i) => row.forEach((v, j) => assert.equal(v, YONI_TABLE[j][i], `${i},${j}`)));
  assert.equal(YONI_TABLE.flat().filter((v) => v === 0).length, 14);
});

test('the same Moon scores 28: everything but Nadi', () => {
  const r = match(mid(0), mid(0));
  assert.equal(r.total, 28);
  assert.equal(r.kootas.at(-1)!.got, 0);
});

test('every score stays inside its limit, for all nakshatra pairs', () => {
  for (let a = 0; a < 27; a++) for (let b = 0; b < 27; b++) {
    const r = match(mid(a), mid(b));
    r.kootas.forEach((k) => assert.ok(k.got >= 0 && k.got <= k.of, `${k.name} ${a}/${b}`));
    assert.ok(r.total <= 36);
  }
  assert.equal(match(0, 0).kootas.reduce((s, k) => s + k.of, 0), 36);
});

test('Bhakoot is lost for signs six and eight apart', () => {
  assert.equal(match(15, 165).kootas[6].got, 0); // Mesha and Kanya
  assert.equal(match(15, 195).kootas[6].got, 7); // Mesha and Tula
});

test('Manglik and numerology', () => {
  assert.equal(manglik(185, 0), true); // Mars in Tula is 7th from Mesha
  assert.equal(manglik(65, 0), false);
  assert.deepEqual(numbers('1990-05-28'), { mulank: 1, bhagyank: 7 });
});
