/**
 * Vedic (sidereal, Lahiri) calculations. Runs both at build time and in the browser.
 * Positions come from astronomy-engine; Rahu/Ketu use the mean node.
 */
import { Body, Ecliptic, GeoVector, MakeTime, Observer, SearchRiseSet, SiderealTime } from 'astronomy-engine';

export const RASHIS = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'];

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

export const GRAHAS = [
  { key: 'Su', name: 'Surya', en: 'Sun', hi: 'सू', color: '#ffb23e' },
  { key: 'Mo', name: 'Chandra', en: 'Moon', hi: 'चं', color: '#dfe6ff' },
  { key: 'Ma', name: 'Mangal', en: 'Mars', hi: 'मं', color: '#ff6b57' },
  { key: 'Me', name: 'Budha', en: 'Mercury', hi: 'बु', color: '#5fd6a4' },
  { key: 'Ju', name: 'Guru', en: 'Jupiter', hi: 'गु', color: '#ffd76a' },
  { key: 'Ve', name: 'Shukra', en: 'Venus', hi: 'शु', color: '#f5a8d0' },
  { key: 'Sa', name: 'Shani', en: 'Saturn', hi: 'श', color: '#8ea2ff' },
  { key: 'Ra', name: 'Rahu', en: 'North node', hi: 'रा', color: '#b7a3c9' },
  { key: 'Ke', name: 'Ketu', en: 'South node', hi: 'के', color: '#c99f8b' },
] as const;

export type GrahaKey = (typeof GRAHAS)[number]['key'];

const BODIES: Partial<Record<GrahaKey, Body>> = {
  Su: Body.Sun, Mo: Body.Moon, Ma: Body.Mars, Me: Body.Mercury, Ju: Body.Jupiter, Ve: Body.Venus, Sa: Body.Saturn,
};

const DAY = 86_400_000;
const NAK_SPAN = 360 / 27;
const rad = Math.PI / 180;
export const norm = (d: number) => ((d % 360) + 360) % 360;

const centuries = (date: Date) => MakeTime(date).tt / 36525;

export function ayanamsa(date: Date): number {
  return 23.853 + (MakeTime(date).tt / 365.25) * (50.2888 / 3600);
}

function tropical(key: GrahaKey, date: Date): number {
  const body = BODIES[key];
  if (body) return Ecliptic(GeoVector(body, date, true)).elon;
  const node = 125.04452 - 1934.136261 * centuries(date);
  return norm(key === 'Ra' ? node : node + 180);
}

export const sidereal = (key: GrahaKey, date: Date) => norm(tropical(key, date) - ayanamsa(date));

export interface Position {
  key: GrahaKey;
  lon: number;
  rashi: number;
  degree: number;
  nakshatra: number;
  pada: number;
  retro: boolean;
}

export function describe(lon: number) {
  return {
    rashi: Math.floor(lon / 30),
    degree: lon % 30,
    nakshatra: Math.floor(lon / NAK_SPAN),
    pada: Math.floor((lon % NAK_SPAN) / (NAK_SPAN / 4)) + 1,
  };
}

export function positions(date: Date): Position[] {
  return GRAHAS.map(({ key }) => {
    const lon = sidereal(key, date);
    const next = sidereal(key, new Date(date.getTime() + DAY / 4));
    const retro = key === 'Ra' || key === 'Ke' || norm(next - lon) > 180;
    return { key, lon, retro, ...describe(lon) };
  });
}

/** Sidereal longitude of the rising point (lagna). */
export function ascendant(date: Date, lat: number, lon: number): number {
  const ramc = norm(SiderealTime(date) * 15 + lon) * rad;
  const eps = (23.4393 - 0.013 * centuries(date)) * rad;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * rad) * Math.sin(eps)));
  return norm(asc / rad - ayanamsa(date));
}

/* ---------- Panchang ---------- */

const TITHI_NAMES = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
const YOGAS = ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];
const VARAS = ['Ravivar', 'Somvar', 'Mangalvar', 'Budhvar', 'Guruvar', 'Shukravar', 'Shanivar'];
/** Which eighth of the daytime is Rahu Kaal, Sunday first (1-based). */
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];

export function tithiName(index: number): string {
  const paksha = index < 15 ? 'Shukla' : 'Krishna';
  if (index === 14) return 'Purnima';
  if (index === 29) return 'Amavasya';
  return `${paksha} ${TITHI_NAMES[index % 15]}`;
}

const elongation = (d: Date) => norm(sidereal('Mo', d) - sidereal('Su', d));
const moonLon = (d: Date) => sidereal('Mo', d);
const yogaSum = (d: Date) => norm(sidereal('Mo', d) + sidereal('Su', d));

/** When an increasing angle leaves its current segment of `span` degrees. */
function segmentEnd(angle: (d: Date) => number, span: number, from: Date): Date {
  const seg = Math.floor(angle(from) / span);
  let lo = from.getTime();
  let hi = lo;
  do { lo = hi; hi += DAY / 12; } while (Math.floor(angle(new Date(hi)) / span) === seg);
  while (hi - lo > 30_000) {
    const mid = (lo + hi) / 2;
    if (Math.floor(angle(new Date(mid)) / span) === seg) lo = mid; else hi = mid;
  }
  return new Date(hi);
}

export const DELHI = { lat: 28.6139, lon: 77.209 };

/** Panchang for Delhi (IST) at the given moment. */
export function panchang(now: Date) {
  const ist = new Date(now.getTime() + 5.5 * 3_600_000);
  const midnight = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - 5.5 * 3_600_000);
  const observer = new Observer(DELHI.lat, DELHI.lon, 216);
  const sunrise = SearchRiseSet(Body.Sun, observer, +1, midnight, 1)!.date;
  const sunset = SearchRiseSet(Body.Sun, observer, -1, midnight, 1)!.date;
  const dayLength = sunset.getTime() - sunrise.getTime();
  const at = (fraction: number) => new Date(sunrise.getTime() + dayLength * fraction);
  const weekday = ist.getUTCDay();
  const rahu = RAHU_PART[weekday] - 1;

  return {
    vara: VARAS[weekday],
    tithi: tithiName(Math.floor(elongation(now) / 12)),
    tithiEnds: segmentEnd(elongation, 12, now),
    nakshatra: NAKSHATRAS[Math.floor(moonLon(now) / NAK_SPAN)],
    nakshatraEnds: segmentEnd(moonLon, NAK_SPAN, now),
    yoga: YOGAS[Math.floor(yogaSum(now) / NAK_SPAN)],
    moonRashi: Math.floor(moonLon(now) / 30),
    sunrise,
    sunset,
    rahuKaal: [at(rahu / 8), at((rahu + 1) / 8)] as const,
    abhijit: [at(7 / 15), at(8 / 15)] as const,
  };
}

/* ---------- Vimshottari dasha ---------- */

const DASHA: [GrahaKey, number][] = [['Ke', 7], ['Ve', 20], ['Su', 6], ['Mo', 10], ['Ma', 7], ['Ra', 18], ['Ju', 16], ['Sa', 19], ['Me', 17]];
const YEAR = 365.25 * DAY;

export function mahadashas(birth: Date, moon: number) {
  const nak = Math.floor(moon / NAK_SPAN);
  const elapsed = (moon % NAK_SPAN) / NAK_SPAN;
  const first = nak % 9;
  let start = birth.getTime() - elapsed * DASHA[first][1] * YEAR;
  return Array.from({ length: 9 }, (_, i) => {
    const [key, years] = DASHA[(first + i) % 9];
    const period = { key, years, start: new Date(start), end: new Date(start + years * YEAR) };
    start = period.end.getTime();
    return period;
  });
}

/* ---------- Time zones ---------- */

function offsetAt(ms: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(ms);
  const v = Object.fromEntries(parts.map((p) => [p.type, Number(p.value)]));
  return Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second) - Math.floor(ms / 1000) * 1000;
}

/** Convert a wall-clock date and time in an IANA zone to a UTC instant (handles DST). */
export function zonedToUtc(date: string, time: string, timeZone: string): Date {
  const wall = Date.parse(`${date}T${time}:00Z`);
  let utc = wall - offsetAt(wall, timeZone);
  utc = wall - offsetAt(utc, timeZone);
  return new Date(utc);
}
