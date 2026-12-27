'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useSettings } from '@/lib/i18n';
import { sameDay } from '@/lib/time';
import { mergeRecent, search, words } from '@/lib/search';
import { sheetTypeOf } from '@/lib/constants';
import { Row } from './Timeline';
import { Chevron, Close, Magnifier } from './Icons';

const PAGE = 1000; // most rows Supabase returns per request
const CHIPS = [['all', 'fAll'], ['notes', 'fNotes'], ['health', 'health'], ['food', 'food'], ['sleep', 'sleep'], ['diaper', 'diaper']];

async function loadAll(childId) {
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase.from('entries').select('*').eq('child_id', childId)
      .order('start_at', { ascending: false }).order('id').range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

export default function Search({ child, ranges, entries, profiles, onOpen, onDay, active, setActive }) {
  const { t, lang } = useSettings();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [archive, setArchive] = useState(null);
  const [failed, setFailed] = useState(false);
  const [limit, setLimit] = useState(40);
  const input = useRef();

  // Download the full history only when someone searches, and again if entries change
  useEffect(() => {
    if (!active) return;
    let live = true;
    loadAll(child.id).then((r) => { if (live) { setArchive(r); setFailed(false); } }).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [active, child.id, entries]);
  useEffect(() => { setLimit(40); }, [q, filter]);

  const { hits, partial } = useMemo(
    () => (active ? search(mergeRecent(archive || [], entries, ranges), q, filter, profiles) : { hits: [], partial: false }),
    [active, archive, entries, ranges, q, filter, profiles]
  );
  const close = () => { setQ(''); setFilter('all'); setActive(false); input.current?.blur(); };
  const asked = q.trim() || filter !== 'all';

  const days = [];
  hits.slice(0, limit).forEach((e) => {
    const last = days[days.length - 1];
    if (last && sameDay(last.day, e.start_at)) last.list.push(e); else days.push({ day: new Date(e.start_at), list: [e] });
  });
  const dateText = (d) => d.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-SG', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="search">
      <form className="search-bar" role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
        <Magnifier size={22} />
        <input ref={input} id="search" type="search" enterKeyHint="search" autoComplete="off" placeholder={t('searchPh')} aria-label={t('search')} value={q} onFocus={() => setActive(true)} onChange={(e) => { setQ(e.target.value); setActive(true); }} />
        {active && <button type="button" className="icon-btn" aria-label={t('close')} onClick={close}><Close size={22} /></button>}
      </form>
      {active && (
        <>
          <div className="search-chips" role="group" aria-label={t('search')}>
            {CHIPS.map(([id, key]) => (
              <button key={id} className="choice" aria-pressed={filter === id} onClick={() => setFilter(id)}>{t(key)}</button>
            ))}
          </div>
          <div role="status" className="search-status">
            {failed ? t('searchFail')
              : !asked ? t('searchTip')
              : !archive ? t('searching')
              : partial && hits.length ? t('searchPartial', { n: hits.length })
              : hits.length === 1 ? t('searchOne') : hits.length ? t('searchCount', { n: hits.length }) : t('searchNone')}
          </div>
          {asked && days.map(({ day, list }) => (
            <section key={day.toDateString()} className="search-day">
              <button className="search-date" onClick={() => { close(); onDay(day); }}>
                <span>{dateText(day)}</span><span className="see-day">{t('seeDay')} <Chevron size={16} /></span>
              </button>
              <ol className="tl">
                {list.map((e) => <li key={e.id}><Row e={e} profiles={profiles} mark={words(q)} onClick={() => onOpen({ type: sheetTypeOf(e), entry: e })} /></li>)}
              </ol>
            </section>
          ))}
          {asked && hits.length > limit && <button className="linkbtn" onClick={() => setLimit(limit + 40)}>{t('moreFoods')}</button>}
        </>
      )}
    </div>
  );
}
