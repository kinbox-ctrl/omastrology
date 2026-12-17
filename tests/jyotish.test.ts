import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ascendant, ayanamsa, mahadashas, norm, panchang, positions, sidereal, zonedToUtc } from '../src/lib/jyotish.ts';

const near = (actual: number, expected: number, tolerance: number) =>
  assert.ok(Math.abs(((actual - expected + 540) % 360) - 180) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);

test('Lahiri ayanamsa at J2000 and in 2026', () => {
  near(ayanamsa(new Date('2000-01-01T12:00:00Z')), 23.85, 0.01);
  near(ayanamsa(new Date('2026-01-01T00:00:00Z')), 24.22, 0.03);
});

test('Makar Sankranti: the Sun enters sidereal Capricorn around 14 Jan 2026', () => {
  assert.ok(sidereal('Su', new Date('2026-01-13T12:00:00Z')) < 270);
  assert.ok(sidereal('Su', new Date('2026-01-15T00:00:00Z')) >= 270);
});

test('solar eclipse of 12 Aug 2026: Sun and Moon conjunct, on the node axis', () => {
  const d = new Date('2026-08-12T17:46:00Z');
  near(sidereal('Mo', d), sidereal('Su', d), 1.5);
  const toNode = Math.min(...['Ra', 'Ke'].map((k) => Math.abs(((sidereal(k as 'Ra', d) - sidereal('Su', d) + 540) % 360) - 180)));
  assert.ok(toNode < 18);
});

test('at sunrise the ascendant sits on the Sun', () => {
  const p = panchang(new Date('2026-06-15T06:00:00Z'));
  near(ascendant(p.sunrise, 28.6139, 77.209), sidereal('Su', p.sunrise), 2);
});

test('Ketu is opposite Rahu, and nine grahas are returned', () => {
  const list = positions(new Date('2026-12-17T00:00:00Z'));
  assert.equal(list.length, 9);
  near(list[8].lon, norm(list[7].lon + 180), 0.001);
});

test('panchang for Delhi', () => {
  const now = new Date('2026-12-17T06:30:00Z'); // Thursday noon IST
  const p = panchang(now);
  assert.equal(p.vara, 'Guruvar');
  assert.ok(p.tithiEnds > now && p.nakshatraEnds > now);
  assert.ok(p.sunrise < p.rahuKaal[0] && p.rahuKaal[1] <= p.sunset);
  near((p.sunrise.getUTCHours() * 60 + p.sunrise.getUTCMinutes()) / 4, (60 + 39) / 4, 2); // about 07:09 IST
});

test('new moon on 9 Dec 2026 is Amavasya or the first tithi', () => {
  assert.equal(panchang(new Date('2026-12-08T20:00:00Z')).tithi, 'Amavasya');
});

test('Vimshottari: start of Ashwini is the full Ketu dasha, periods total 120 years', () => {
  const birth = new Date('1990-01-01T00:00:00Z');
  const list = mahadashas(birth, 0);
  assert.equal(list[0].key, 'Ke');
  assert.equal(list[0].start.getTime(), birth.getTime());
  assert.equal(list.reduce((s, d) => s + d.years, 0), 120);
  assert.equal(mahadashas(birth, 40)[0].key, 'Mo'); // Rohini
});

test('time zones including daylight saving', () => {
  assert.equal(zonedToUtc('1990-05-10', '10:00', 'Asia/Kolkata').toISOString(), '1990-05-10T04:30:00.000Z');
  assert.equal(zonedToUtc('2020-07-01', '12:00', 'Europe/London').toISOString(), '2020-07-01T11:00:00.000Z');
  assert.equal(zonedToUtc('2020-01-01', '12:00', 'America/New_York').toISOString(), '2020-01-01T17:00:00.000Z');
});
