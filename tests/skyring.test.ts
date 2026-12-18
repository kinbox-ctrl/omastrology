import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeMarks } from '../src/lib/skyring.ts';

const apart = (x: number, y: number) => Math.min((x - y + 360) % 360, (y - x + 360) % 360);

test('markers in the same lane never overlap, even in a tight cluster across 0°', () => {
  for (const lons of [[358, 1, 3, 5, 100, 102, 200, 300, 120], [10, 10, 10, 10, 10, 10, 10, 10, 190]]) {
    const marks = placeMarks(lons);
    marks.forEach((m, i) => marks.forEach((n, j) => {
      if (i < j && m.inner === n.inner) assert.ok(apart(m.a, n.a) >= 13 - 1e-9, `${i}/${j}`);
    }));
  }
});

test('a graha on its own keeps its true angle', () => {
  assert.deepEqual(placeMarks([40, 220]), [{ a: 40, inner: false }, { a: 220, inner: false }]);
});
