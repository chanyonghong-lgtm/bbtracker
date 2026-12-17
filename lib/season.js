// Festive theme: shows automatically between these dates (inclusive, phone's local time).
// Change the dates here next year; nothing else needs editing.
export const FESTIVE_FROM = { month: 12, day: 17 }; // 17 Dec
export const FESTIVE_TO = { month: 1, day: 7 };     // 7 Jan

export function inFestiveSeason(d = new Date()) {
  const m = d.getMonth() + 1, day = d.getDate();
  const afterStart = m > FESTIVE_FROM.month || (m === FESTIVE_FROM.month && day >= FESTIVE_FROM.day);
  const beforeEnd = m < FESTIVE_TO.month || (m === FESTIVE_TO.month && day <= FESTIVE_TO.day);
  return afterStart || beforeEnd; // the season wraps over the new year
}

// Which greeting to show
export const greetingKey = (d = new Date()) => (d.getMonth() === 11 && d.getDate() <= 26 ? 'merryXmas' : 'happyNY');
