'use client';
import { useMemo } from 'react';
import { useSettings } from '@/lib/i18n';
import { greetingKey } from '@/lib/season';

// Six-armed snowflake, drawn so it looks the same on every phone (no emoji)
export const Flake = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    {[0, 60, 120].map((r) => (
      <g key={r} transform={`rotate(${r} 12 12)`}>
        <path d="M12 2v20" />
        <path d="M12 6l-2.5-2.5M12 6l2.5-2.5M12 18l-2.5 2.5M12 18l2.5 2.5" />
      </g>
    ))}
  </svg>
);

export const Snowman = ({ size = 56 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden="true">
    {/* body */}
    <circle cx="25" cy="44" r="14" fill="#fff" stroke="var(--ink)" strokeWidth="1.8" />
    <circle cx="25" cy="22" r="10" fill="#fff" stroke="var(--ink)" strokeWidth="1.8" />
    {/* hat */}
    <rect x="16" y="11" width="18" height="3" rx="1.5" fill="var(--ink)" />
    <rect x="19" y="2" width="12" height="10" rx="2" fill="var(--ink)" />
    <rect x="19" y="8" width="12" height="2.5" fill="var(--festive-red)" />
    {/* face */}
    <circle cx="21.5" cy="20" r="1.3" fill="var(--ink)" />
    <circle cx="28.5" cy="20" r="1.3" fill="var(--ink)" />
    <path d="M25 22.5l6 1.5-6 1z" fill="#e8893a" />
    <path d="M21 27q4 2.5 8 0" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
    {/* scarf */}
    <path d="M15.5 30.5q9.5 4 19 0v3.5q-9.5 4-19 0z" fill="var(--festive-red)" />
    <path d="M30 33l1.5 8h-4z" fill="var(--festive-red)" />
    {/* buttons */}
    <circle cx="25" cy="40" r="1.4" fill="var(--ink)" />
    <circle cx="25" cy="46" r="1.4" fill="var(--ink)" />
    {/* arms */}
    <path d="M12 40l-7-6M7 35.5l-2.5 0.5M38 40l7-6M43 35.5l2.5 0.5" stroke="#8a5a2b" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

// Falling snow over the whole screen. It never blocks taps.
export function Snowfall({ count = 18 }) {
  const flakes = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      left: (i * 97) % 100,               // spread across the width
      size: 10 + ((i * 7) % 12),
      dur: 9 + ((i * 13) % 9),            // 9 to 17 s per fall
      delay: -((i * 37) % 17),            // start mid-fall so snow is visible at once
      drift: ((i % 5) - 2) * 14,
      op: 0.45 + ((i * 11) % 5) / 10,
    })),
    [count]
  );
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{ left: `${f.left}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, opacity: f.op, '--drift': `${f.drift}px` }}
        >
          <Flake size={f.size} />
        </span>
      ))}
    </div>
  );
}

export function FestiveBanner() {
  const { t } = useSettings();
  return (
    <div className="festive-banner">
      <Snowman size={46} />
      <div>
        <div className="festive-title">{t(greetingKey())}</div>
        <div className="festive-sub">{t('festiveSub')}</div>
      </div>
      <span className="festive-flakes" aria-hidden="true"><Flake size={18} /><Flake size={12} /><Flake size={15} /></span>
    </div>
  );
}
