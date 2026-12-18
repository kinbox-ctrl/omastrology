/**
 * Ashtakoota (36 guna) matching from each person's sidereal Moon longitude.
 * Traditions differ on a few tables and on exceptions; this uses the common North Indian ones.
 */
export const YONIS = ['Horse', 'Elephant', 'Sheep', 'Serpent', 'Dog', 'Cat', 'Rat', 'Cow', 'Buffalo', 'Tiger', 'Deer', 'Monkey', 'Mongoose', 'Lion'];
export const YONI_TABLE = [
  '42232221013321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212',
  '12312224303221', '03312223412221', '11121120141121', '32220323214221', '33022322212432', '22301212222342', '10121121111224',
].map((row) => [...row].map(Number));
/** Yoni of each nakshatra, Ashwini first. */
const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
/** 0 Deva, 1 Manushya, 2 Rakshasa. */
const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
/** Rows are the bride's gana, columns the groom's. */
const GANA_TABLE = [[6, 6, 1], [5, 6, 0], [1, 0, 6]];
/** 0 Adi, 1 Madhya, 2 Antya: runs forwards then backwards along the nakshatras. */
const nadi = (nak: number) => [0, 1, 2, 2, 1, 0][nak % 6];
/** Varna rank of each rashi: 3 Brahmin, 2 Kshatriya, 1 Vaishya, 0 Shudra. */
const VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3];
/** Vashya class: 0 quadruped, 1 human, 2 water, 3 wild, 4 insect. Dhanu and Makara change halfway. */
const vashya = (lon: number) => {
  const sign = Math.floor(lon / 30), late = lon % 30 >= 15;
  if (sign === 8) return late ? 0 : 1;
  if (sign === 9) return late ? 2 : 0;
  return [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2][sign];
};
const VASHYA_TABLE = [[2, 1, 1, 0.5, 1], [1, 2, 0.5, 0, 1], [1, 0.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]];

// Grahas: Su 0, Mo 1, Ma 2, Me 3, Ju 4, Ve 5, Sa 6.
const LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
const FRIENDS = [[1, 2, 4], [0, 3], [0, 1, 4], [0, 5], [0, 1, 2], [3, 6], [3, 5]];
const ENEMIES = [[5, 6], [], [3], [1], [3, 5], [0, 1], [0, 1, 2]];
const feels = (a: number, b: number) => (FRIENDS[a].includes(b) ? 2 : ENEMIES[a].includes(b) ? 0 : 1);
function maitri(a: number, b: number): number {
  if (a === b) return 5;
  const pair = [feels(a, b), feels(b, a)].sort().join('');
  return { '22': 5, '12': 4, '11': 3, '02': 1, '01': 0.5, '00': 0 }[pair]!;
}

export interface Koota { name: string; about: string; got: number; of: number }

export function match(brideMoon: number, groomMoon: number) {
  const nak = (lon: number) => Math.floor(lon / (360 / 27));
  const sign = (lon: number) => Math.floor(lon / 30);
  const [bn, gn, bs, gs] = [nak(brideMoon), nak(groomMoon), sign(brideMoon), sign(groomMoon)];
  // Tara: count from one nakshatra to the other; the 3rd, 5th and 7th of each nine are unfavourable.
  const tara = (from: number, to: number) => ([3, 5, 7].includes((((to - from + 27) % 27) + 1) % 9) ? 0 : 1.5);
  const apart = ((gs - bs + 12) % 12) + 1;

  const kootas: Koota[] = [
    { name: 'Varna', about: 'Temperament and values', got: VARNA[gs] >= VARNA[bs] ? 1 : 0, of: 1 },
    { name: 'Vashya', about: 'Mutual influence', got: VASHYA_TABLE[vashya(brideMoon)][vashya(groomMoon)], of: 2 },
    { name: 'Tara', about: 'Wellbeing and fortune', got: tara(bn, gn) + tara(gn, bn), of: 3 },
    { name: 'Yoni', about: 'Physical compatibility', got: YONI_TABLE[YONI[bn]][YONI[gn]], of: 4 },
    { name: 'Graha Maitri', about: 'Friendship of minds', got: maitri(LORD[bs], LORD[gs]), of: 5 },
    { name: 'Gana', about: 'Nature', got: GANA_TABLE[GANA[bn]][GANA[gn]], of: 6 },
    { name: 'Bhakoot', about: 'Love and family life', got: [2, 12, 5, 9, 6, 8].includes(apart) ? 0 : 7, of: 7 },
    { name: 'Nadi', about: 'Health and children', got: nadi(bn) === nadi(gn) ? 0 : 8, of: 8 },
  ];
  return { kootas, total: kootas.reduce((sum, k) => sum + k.got, 0) };
}

/** Manglik when Mars stands in the 1st, 4th, 7th, 8th or 12th from the reference sign. */
export const manglik = (marsLon: number, fromSign: number) => [1, 4, 7, 8, 12].includes(((Math.floor(marsLon / 30) - fromSign + 12) % 12) + 1);
