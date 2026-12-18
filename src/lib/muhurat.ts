/** Choghadiya, upcoming tithis and Saturn's periods, for Delhi (IST). */
import { Body, Observer, SearchRiseSet } from 'astronomy-engine';
import { DELHI, sidereal } from './jyotish.ts';

const DAY = 86_400_000;
const IST = 5.5 * 3_600_000;
const observer = new Observer(DELHI.lat, DELHI.lon, 216);
const rise = (dir: 1 | -1, from: Date) => SearchRiseSet(Body.Sun, observer, dir, from, 2)!.date;
/** The instant of 00:00 IST on the Indian date that `now` falls in. */
export const midnightIST = (now: Date) => new Date(Math.floor((now.getTime() + IST) / DAY) * DAY - IST);

const NAMES = ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'];
export const QUALITY: Record<string, 'good' | 'fair' | 'avoid'> = { Amrit: 'good', Shubh: 'good', Labh: 'good', Char: 'fair', Udveg: 'avoid', Kaal: 'avoid', Rog: 'avoid' };
/** First choghadiya of the day and of the night, Sunday first, as an index into NAMES. */
const DAY_START = [0, 3, 6, 2, 5, 1, 4];
const NIGHT_START = [5, 1, 4, 0, 3, 6, 2];

export function choghadiya(now: Date) {
  // Before sunrise the previous day's night is still running.
  let midnight = midnightIST(now);
  if (now < rise(1, midnight)) midnight = new Date(midnight.getTime() - DAY);
  const sunrise = rise(1, midnight), sunset = rise(-1, sunrise), next = rise(1, sunset);
  const weekday = new Date(midnight.getTime() + IST).getUTCDay();
  const split = (from: Date, to: Date, first: number, step: number) => Array.from({ length: 8 }, (_, i) => {
    const part = (to.getTime() - from.getTime()) / 8;
    const name = NAMES[(first + i * step) % 7];
    return { name, quality: QUALITY[name], start: new Date(from.getTime() + part * i), end: new Date(from.getTime() + part * (i + 1)) };
  });
  return { day: split(sunrise, sunset, DAY_START[weekday], 1), night: split(sunset, next, NIGHT_START[weekday], 5) };
}

export const elongation = (d: Date) => (sidereal('Mo', d) - sidereal('Su', d) + 360) % 360;

const WANTED: Record<number, string> = { 10: 'Shukla Ekadashi', 14: 'Purnima', 25: 'Krishna Ekadashi', 29: 'Amavasya' };

/** Days on which these tithis are current at sunrise (a skipped tithi goes to the day it began). */
export function upcomingTithis(now: Date, days = 75) {
  const start = midnightIST(now).getTime();
  const tithiAt = (i: number) => Math.floor(elongation(rise(1, new Date(start + i * DAY))) / 12);
  const found: { date: Date; name: string }[] = [];
  let before = tithiAt(-1), today = tithiAt(0);
  for (let i = 0; i < days; i++) {
    const tomorrow = tithiAt(i + 1);
    for (const [key, name] of Object.entries(WANTED)) {
      const t = Number(key);
      const current = today === t && before !== t;
      const skipped = today === (t + 29) % 30 && tomorrow === (t + 1) % 30;
      if (current || skipped) found.push({ date: new Date(start + i * DAY + DAY / 2), name });
    }
    [before, today] = [today, tomorrow];
  }
  return found;
}

export const saturnSign = (d: Date) => Math.floor(sidereal('Sa', d) / 30);

/** Saturn's stay in each sign between two dates; retrograde returns appear as separate stays. */
export function saturnStays(from: Date, to: Date) {
  const stays: { sign: number; start: Date; end: Date }[] = [];
  let start = from, sign = saturnSign(from);
  for (let t = from.getTime() + DAY; t <= to.getTime(); t += DAY) {
    const s = saturnSign(new Date(t));
    if (s !== sign) { stays.push({ sign, start, end: new Date(t) }); start = new Date(t); sign = s; }
  }
  stays.push({ sign, start, end: to });
  return stays;
}

/** What Saturn's sign means for a Moon sign. */
export function saturnPhase(saturn: number, moon: number): string | null {
  const house = ((saturn - moon + 12) % 12) + 1;
  return ({ 12: 'Sade Sati, first phase', 1: 'Sade Sati, peak phase', 2: 'Sade Sati, last phase', 4: 'Dhaiya (4th from Moon)', 8: 'Dhaiya (8th from Moon)' } as Record<number, string>)[house] ?? null;
}
