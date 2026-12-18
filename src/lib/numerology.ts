/** Reduce a number to a single digit. */
export const root = (n: number): number => (n < 10 ? n : root([...String(n)].reduce((s, d) => s + Number(d), 0)));

/** Mulank from the day of the month; Bhagyank from the whole date (yyyy-mm-dd). */
export function numbers(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return { mulank: root(d), bhagyank: root(root(d) + root(m) + root(y)) };
}

/** Traditional ruling graha and qualities of 1 to 9. */
export const NUMBERS = [
  ['Surya', 'Sunday', 'Leadership, independence and drive'], ['Chandra', 'Monday', 'Sensitivity, imagination and cooperation'],
  ['Guru', 'Thursday', 'Learning, discipline and optimism'], ['Rahu', 'Sunday', 'Originality, practicality and sudden change'],
  ['Budha', 'Wednesday', 'Quick thinking, speech and versatility'], ['Shukra', 'Friday', 'Affection, beauty and comfort'],
  ['Ketu', 'Monday', 'Reflection, research and spirituality'], ['Shani', 'Saturday', 'Patience, hard work and ambition'],
  ['Mangal', 'Tuesday', 'Courage, energy and determination'],
];
