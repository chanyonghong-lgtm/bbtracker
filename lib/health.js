// Temperature and symptoms. Stored as entries of type 'health':
// data = { temp?: 38.4, method?: 'ear', symptoms?: ['cough'] }, plus the usual notes.

export const METHODS = ['ear', 'forehead', 'armpit', 'mouth'];

// A reading ABOVE this counts as a fever. Ear, mouth and armpit: KK Women's and Children's Hospital.
// KKH gives no forehead figure, so forehead uses the lower mouth level to be cautious.
export const FEVER_ABOVE = { ear: 37.8, forehead: 37.5, armpit: 37.3, mouth: 37.5 };
export const HIGH_ABOVE = 39; // HealthHub: above 39 with other symptoms needs a doctor

export const TEMP_PRESETS = [37, 37.5, 38, 38.5, 39, 39.5];
export const TEMP_MIN = 34;
export const TEMP_MAX = 43;

export const SYMPTOMS = [
  { id: 'cough', icon: '😷' },
  { id: 'runnynose', icon: '🤧' },
  { id: 'sorethroat', icon: '😣' },
  { id: 'earpain', icon: '👂' },
  { id: 'vomiting', icon: '🤮' },
  { id: 'diarrhoea', icon: '🚽' },
  { id: 'rash', icon: '🔴' },
  { id: 'noteating', icon: '🍽️' },
  { id: 'tired', icon: '🥱' },
  { id: 'cranky', icon: '😢' },
];
export const symptomIcon = (id) => SYMPTOMS.find((s) => s.id === id)?.icon || '';

export const round1 = (n) => Math.round(n * 10) / 10;

// '38,4', '38.4' or '384' (no decimal point typed) -> 38.4; blank -> null; anything else -> NaN
export const parseTemp = (v) => {
  const s = String(v ?? '').trim().replace(',', '.');
  if (!s) return null;
  if (/^\d{3}$/.test(s)) return Number(s) / 10;
  return /^\d+(\.\d*)?$/.test(s) ? round1(Number(s)) : NaN;
};
export const validTemp = (n) => n >= TEMP_MIN && n <= TEMP_MAX;

export const tempLevel = (temp, method) => {
  if (!validTemp(temp)) return null;
  if (temp > HIGH_ABOVE) return 'high';
  return temp > (FEVER_ABOVE[method] ?? 37.5) ? 'fever' : 'normal';
};
