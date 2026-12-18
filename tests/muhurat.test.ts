import { test } from 'node:test';
import assert from 'node:assert/strict';
import { choghadiya, upcomingTithis, saturnSign, saturnPhase } from '../src/lib/muhurat.ts';

test('a Sunday runs Udveg first by day and Shubh first by night', () => {
  const c = choghadiya(new Date('2026-12-20T06:00:00Z')); // Sunday, 11:30 IST
  assert.deepEqual(c.day.map((x) => x.name), ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog', 'Udveg']);
  assert.deepEqual(c.night.map((x) => x.name), ['Shubh', 'Amrit', 'Char', 'Rog', 'Kaal', 'Labh', 'Udveg', 'Shubh']);
  assert.equal(c.day[7].end.getTime(), c.night[0].start.getTime());
});

test('before sunrise the previous night is still running', () => {
  const now = new Date('2026-12-20T20:00:00Z'); // 01:30 IST Monday
  const c = choghadiya(now);
  assert.ok(c.night[0].start <= now && now < c.night[7].end);
  assert.equal(c.night[0].name, 'Shubh'); // still Sunday night
});

test('each lunar month brings two ekadashis, one purnima and one amavasya', () => {
  const list = upcomingTithis(new Date('2026-12-18T00:00:00Z'), 118); // four lunar months
  for (const name of ['Shukla Ekadashi', 'Purnima', 'Krishna Ekadashi', 'Amavasya']) {
    const days = list.filter((x) => x.name === name).map((x) => x.date.getTime() / 86_400_000);
    assert.ok(days.length >= 3 && days.length <= 5, `${name} ${days.length}`);
    days.slice(1).forEach((d, i) => assert.ok(d - days[i] >= 28 && d - days[i] <= 31, `${name} gap ${d - days[i]}`));
  }
});

test('Saturn is in Meena in December 2026, which is the peak for a Meena Moon', () => {
  assert.equal(saturnSign(new Date('2026-12-18T00:00:00Z')), 11);
  assert.equal(saturnPhase(11, 11), 'Sade Sati, peak phase');
  assert.equal(saturnPhase(11, 0), 'Sade Sati, first phase');
  assert.equal(saturnPhase(11, 3), null);
});
