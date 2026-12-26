// Festive themes switch on and off by themselves, using the phone's local date.

// Christmas and New Year: same dates every year (inclusive)
const XMAS_FROM = [12, 17]; // 17 Dec
const XMAS_TO = [1, 7];     // 7 Jan

// Chinese New Year: day 1 of each year, and its zodiac animal. The theme runs for 15 days.
// 2027 is the date gazetted by MOM. Check later years against mom.gov.sg when they are announced.
// (Phones can calculate lunar dates themselves, but some get 2027 and 2030 wrong by a day.)
export const CNY_DAYS = 15;
export const CNY = [
  { year: 2027, month: 2, day: 6, animal: 'goat' },
  { year: 2028, month: 1, day: 26, animal: 'monkey' },
  { year: 2029, month: 2, day: 13, animal: 'rooster' },
  { year: 2030, month: 2, day: 3, animal: 'dog' },
  { year: 2031, month: 1, day: 23, animal: 'pig' },
  { year: 2032, month: 2, day: 11, animal: 'rat' },
];

// Returns { id: 'xmas' }, { id: 'cny', animal, lastDay } or null
export function currentSeason(d = new Date()) {
  const m = d.getMonth() + 1, day = d.getDate();
  if ((m === XMAS_FROM[0] && day >= XMAS_FROM[1]) || (m === XMAS_TO[0] && day <= XMAS_TO[1])) return { id: 'xmas' };
  const c = CNY.find((x) => x.year === d.getFullYear());
  if (!c) return null;
  const first = new Date(c.year, c.month - 1, c.day);
  const after = new Date(c.year, c.month - 1, c.day + CNY_DAYS);
  return d >= first && d < after ? cnySeason(c) : null;
}
const cnySeason = (c) => ({ id: 'cny', animal: c.animal, lastDay: new Date(c.year, c.month - 1, c.day + CNY_DAYS - 1) });

// Preview a theme at any time by adding ?theme=cny or ?theme=xmas to the web address
export function seasonNow(search = typeof window === 'undefined' ? '' : window.location.search, d = new Date()) {
  const want = new URLSearchParams(search).get('theme');
  if (want === 'xmas') return { id: 'xmas' };
  if (want === 'cny') return cnySeason(CNY.find((x) => new Date(x.year, x.month - 1, x.day + CNY_DAYS) > d) || CNY[CNY.length - 1]);
  return currentSeason(d);
}

// Christmas theme: both greetings until 31 Dec, then "Happy New Year!" from 1 Jan
export const greetingKey = (d = new Date()) => (d.getMonth() === 11 ? 'merryXmas' : 'happyNY');
