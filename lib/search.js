import { DICTS } from './i18n';
import { DIAPER_LABEL, foodName, isMilkOnly, milkMl } from './constants';
import { tempLevel } from './health';

// Small words people type in a sentence, such as "fever due to RSV"
const SKIP = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'to', 'due', 'for', 'from', 'with', 'in', 'on', 'at', 'was', 'is', 'had', 'has', 'by', 'when', 'because']);

export const words = (q) => {
  const all = q.toLowerCase().split(/[\s,;]+/).filter(Boolean);
  const kept = all.filter((w) => !SKIP.has(w));
  return kept.length ? kept : all;
};

// Everything searchable about one entry, in both languages, so 发烧 also finds entries logged in English
export function entryText(e, profiles) {
  const d = e.data || {}, out = [e.notes, profiles[e.created_by]];
  for (const dict of Object.values(DICTS)) {
    const t = (k) => (typeof dict[k] === 'string' ? dict[k] : '');
    if (e.type === 'sleep') out.push(t('sleep'));
    if (e.type === 'solids') {
      if (!isMilkOnly(e)) out.push(t('food'), t(d.meal), ...(d.foods || []).map((f) => foodName(f, t)));
      if (milkMl(e)) out.push(t('milk'), t(`milk_${d.milk.kind}`));
    }
    if (e.type === 'diaper') out.push(t('diaper'), t(DIAPER_LABEL[d.kind]), d.consistency && t(d.consistency), d.colour && t(d.colour));
    if (e.type === 'health') {
      const level = tempLevel(d.temp, d.method);
      out.push(t('health'), ...(d.symptoms || []).map((s) => t(`s_${s}`)));
      // A normal reading is labelled "No fever", which must not match a search for "fever"
      if (level && level !== 'normal') out.push(t(`lvl_${level}`), t('lvl_fever'));
    }
  }
  if (e.type === 'solids') out.push(...(d.foods || []).map((f) => f.detail));
  if (e.type === 'health' && d.temp) out.push(d.temp.toFixed(1));
  return out.filter(Boolean).join(' | ').toLowerCase();
}

// Latin words match from the start of a word ("vomit" finds "vomiting", "ear" doesn't find "pear")
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// iPhones older than iOS 16.4 can't do that check, so there the word matches anywhere.
const wordStart = (() => { try { new RegExp('(?<![a-z0-9])a'); return '(?<![a-z0-9])'; } catch { return ''; } })();
export const matcher = (w, flags = '') => new RegExp((/^[a-z0-9]/.test(w) ? wordStart : '') + esc(w), flags);

export const FILTERS = {
  all: () => true,
  notes: (e) => !!e.notes,
  health: (e) => e.type === 'health',
  food: (e) => e.type === 'solids',
  sleep: (e) => e.type === 'sleep',
  diaper: (e) => e.type === 'diaper',
};

// Entries with every word; if there are none, entries with any of the words (partial: true)
export function search(entries, q, filter, profiles) {
  const pool = entries.filter(FILTERS[filter]);
  const ws = words(q);
  if (!ws.length) return { hits: filter === 'all' ? [] : pool, partial: false };
  const res = ws.map((w) => matcher(w));
  const scored = pool.map((e) => { const x = entryText(e, profiles); return [e, res.filter((r) => r.test(x)).length]; });
  const full = scored.filter(([, n]) => n === ws.length);
  if (full.length || ws.length === 1) return { hits: full.map(([e]) => e), partial: false };
  return { hits: scored.filter(([, n]) => n > 0).map(([e]) => e), partial: true };
}

// Entries on screen are the most up to date, so within the time spans they cover they replace the downloaded copy
export function mergeRecent(archive, recent, ranges) {
  const ids = new Set(recent.map((e) => e.id));
  const time = (e) => new Date(e.start_at).getTime();
  const covered = (e) => (ranges || []).some(([from, to]) => time(e) >= from && time(e) < to);
  const rest = new Map(archive.filter((e) => !ids.has(e.id) && !covered(e)).map((e) => [e.id, e]));
  return [...rest.values(), ...recent].sort((a, b) => time(b) - time(a));
}
