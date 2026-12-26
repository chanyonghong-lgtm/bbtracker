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

// Chinese New Year set
export const Blossom = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    {[0, 72, 144, 216, 288].map((r) => <circle key={r} cx="12" cy="6.6" r="4.7" fill="#f3a0ac" stroke="#dd7787" strokeWidth="0.7" transform={`rotate(${r} 12 12)`} />)}
    <circle cx="12" cy="12" r="2.6" fill="#f2c14b" />
  </svg>
);

export const Coin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#efbf45" stroke="#b9851a" strokeWidth="1.6" />
    <rect x="8.8" y="8.8" width="6.4" height="6.4" fill="#fcf8f3" stroke="#b9851a" strokeWidth="1.4" />
  </svg>
);

export const Lantern = ({ size = 44 }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 50 70" aria-hidden="true">
    <path d="M25 0v9" stroke="#b9851a" strokeWidth="2" />
    <rect x="17" y="8" width="16" height="5" rx="1.5" fill="#e5a91c" />
    <ellipse cx="25" cy="28" rx="21" ry="16" fill="var(--cny-red)" />
    <path d="M25 12v32M15.5 14q-8 14 0 28M34.5 14q8 14 0 28" fill="none" stroke="#f0b9a0" strokeWidth="1.3" opacity="0.75" />
    <circle cx="25" cy="28" r="8.5" fill="#f6cf62" />
    <text x="25" y="32.2" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--cny-red)">春</text>
    <rect x="17" y="43" width="16" height="4.5" rx="1.5" fill="#e5a91c" />
    <path d="M20 48v13M25 48v18M30 48v13" stroke="#e5a91c" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Oranges = ({ size = 60 }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
    {[[20, 28], [44, 28]].map(([x, y]) => (
      <g key={x}>
        <circle cx={x} cy={y} r="15.5" fill="#f08a24" stroke="#c9650f" strokeWidth="1.5" />
        <path d={`M${x - 8} ${y - 5}q3-5 8-5.5`} fill="none" stroke="#ffd09a" strokeWidth="2" strokeLinecap="round" />
        <path d={`M${x} ${y - 14}q2-9 11-8q-2 8-11 8z`} fill="#3f7a5a" />
      </g>
    ))}
  </svg>
);

// Falling snow (or blossoms and coins) over the whole screen. It never blocks taps.
export function Snowfall({ theme = 'xmas', count = theme === 'cny' ? 16 : 18 }) {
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
          {theme !== 'cny' ? <Flake size={f.size} /> : i % 4 === 3 ? <Coin size={f.size + 4} /> : <Blossom size={f.size + 5} />}
        </span>
      ))}
    </div>
  );
}

export function FestiveBanner({ season }) {
  const { t } = useSettings();
  if (season.id === 'cny') {
    return (
      <div className="festive-banner cny">
        <Oranges />
        <div>
          <div className="festive-title">{t('happyCNY')}</div>
          <div className="festive-sub">{t(`zodiac_${season.animal}`)}</div>
        </div>
        <span className="festive-flakes" aria-hidden="true"><Blossom size={24} /><Blossom size={16} /></span>
      </div>
    );
  }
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
