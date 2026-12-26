// Temperature and symptoms. Stored as entries of type 'health':
// data = { temp?: 38.4, method?: 'ear', symptoms?: ['cough'] }, plus the usual notes.

export const METHODS = ['ear', 'forehead', 'armpit', 'mouth'];

// A reading ABOVE this counts as a fever. Ear, mouth and armpit: KK Women's and Children's Hospital.
// KKH gives no forehead figure, so forehead uses the lower mouth level to be cautious.
export const FEVER_ABOVE = { ear: 37.8, forehead: 37.5, armpit: 37.3, mouth: 37.5 };
export const MILD_UP_TO = 38;  // above 38 is the general fever level used by HealthHub
export const FEVER_UP_TO = 39; // HealthHub: above 39 with other symptoms needs a doctor
export const VERY_HIGH_FROM = 40; // NUH: repeatedly at 40 even with medicine needs a doctor within 24 hours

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

export const LEVELS = ['normal', 'mild', 'fever', 'high', 'veryhigh'];

export const tempLevel = (temp, method) => {
  if (!validTemp(temp)) return null;
  if (temp >= VERY_HIGH_FROM) return 'veryhigh';
  if (temp > FEVER_UP_TO) return 'high';
  if (temp > MILD_UP_TO) return 'fever';
  return temp > (FEVER_ABOVE[method] ?? 37.5) ? 'mild' : 'normal';
};

// Range shown under each level. "No fever" and "Mild" depend on where it was measured.
export const levelRange = (level, method) => {
  const f = (n) => n.toFixed(1);
  const base = FEVER_ABOVE[method] ?? 37.5;
  return {
    normal: `≤${f(base)}`,
    mild: `${f(base + 0.1)}–${f(MILD_UP_TO)}`,
    fever: `${f(MILD_UP_TO + 0.1)}–${f(FEVER_UP_TO)}`,
    high: `${f(FEVER_UP_TO + 0.1)}–${f(VERY_HIGH_FROM - 0.1)}`,
    veryhigh: `≥${f(VERY_HIGH_FROM)}`,
  }[level];
};
