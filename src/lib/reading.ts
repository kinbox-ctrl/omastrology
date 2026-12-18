/** The plain facts an astrologer starts from for one concern. No predictions are made here. */
import { ascendant, describe, mahadashas, positions, type GrahaKey } from './jyotish.ts';

/** Lord of each rashi, Mesha first. */
export const LORDS: GrahaKey[] = ['Ma', 'Ve', 'Me', 'Mo', 'Su', 'Me', 'Ve', 'Ma', 'Ju', 'Sa', 'Sa', 'Ju'];

export const CONCERN_HOUSES: Record<string, number[]> = {
  'love-problem': [5, 7], 'marriage-delay': [7], 'love-marriage': [5, 7, 9], 'ex-love-back': [7],
  'career-problem': [10, 6], 'business-loss': [10, 11, 7], 'family-dispute': [4, 2], 'negative-energy': [8, 12, 1],
};

export const HOUSE_THEMES = ['self and health', 'family and savings', 'courage and siblings', 'home and peace of mind', 'romance and children', 'service, debts and rivals', 'partnership and marriage', 'sudden change', 'fortune and elders', 'profession', 'gains', 'loss and rest'];

export function reading(birth: Date, place: { lat: number; lon: number } | null, concern: string, now = new Date()) {
  const sky = positions(birth);
  const moon = sky.find((p) => p.key === 'Mo')!;
  // Without a birth time there is no Lagna, so the houses are counted from the Moon.
  const first = place ? describe(ascendant(birth, place.lat, place.lon)).rashi : moon.rashi;
  const houseOf = (rashi: number) => ((rashi - first + 12) % 12) + 1;
  const houses = (CONCERN_HOUSES[concern] ?? [1]).map((n) => {
    const sign = (first + n - 1) % 12;
    const lord = LORDS[sign];
    const at = sky.find((p) => p.key === lord)!;
    return { n, sign, lord, lordHouse: houseOf(at.rashi), lordSign: at.rashi, occupants: sky.filter((p) => p.rashi === sign).map((p) => p.key) };
  });
  const dasha = mahadashas(birth, moon.lon).find((d) => d.start <= now && now < d.end);
  return { sky, moon, first, houses, dasha, fromLagna: !!place };
}
