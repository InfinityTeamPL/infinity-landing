import s from './asystent.module.css';

export type Nastroj = 'spokojna' | 'mysli' | 'mowi' | 'cieszy';

/**
 * Ada: postać rysowana w SVG, z okularami w kształcie znaku Infinity.
 * Mruga, wodzi wzrokiem za kursorem (zmienne --oko-x i --oko-y ustawia
 * przycisk), a gdy myśli, po oprawkach biegnie światło.
 */
export default function Postac({ nastroj = 'spokojna', macha = false }: { nastroj?: Nastroj; macha?: boolean }) {
  const oprawki = 'M48 45c-4-7-9-10-15-10a10 10 0 0 0 0 20c6 0 11-3 15-10s9-10 15-10a10 10 0 0 1 0 20c-6 0-11-3-15-10Z';
  return (
    <svg viewBox="0 0 96 96" className={s.postac} data-nastroj={nastroj} aria-hidden="true" focusable="false">
      {/* tył włosów */}
      <path d="M21 43C19 21 32 9 49 9s29 13 27 35l3 25c-9 5-53 5-62 0Z" fill="#140500" />
      {/* tułów */}
      <path d="M13 96c1-15 13-22 35-22s34 7 35 22Z" fill="#140500" />
      <path d="M39 73h18v4c0 5-4 9-9 9s-9-4-9-9Z" fill="#E9C9AE" />
      <g className={s.glowa}>
        <path d="M25 41c0-15 9-23 23-23s23 8 23 23c0 20-9 34-23 34S25 61 25 41Z" fill="#F7DFC9" />
        {/* grzywka */}
        <path d="M23 43c0-20 11-28 26-28 14 0 24 9 24 28-6-5-9-10-11-17-9 7-23 10-33 9-2 2-4 5-6 8Z" fill="#140500" />
        <g className={s.oczy}>
          <ellipse cx="34" cy="45" rx="3.1" ry="3.9" fill="#140500" />
          <ellipse cx="62" cy="45" rx="3.1" ry="3.9" fill="#140500" />
        </g>
        <path d={oprawki} fill="rgba(255,255,255,.28)" stroke="#FD2601" strokeWidth="3" strokeLinejoin="round" />
        <path d={oprawki} className={s.blask} pathLength={100} fill="none" stroke="#FFD9B0" strokeWidth="3" strokeLinecap="round" />
        <path className={s.usmiech} d="M41 63c4 4 10 4 14 0" fill="none" stroke="#140500" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse className={s.usta} cx="48" cy="64.5" rx="4.6" ry="3.4" fill="#140500" />
      </g>
      {macha && (
        <g className={s.dlon}>
          <path d="M79 94 82 70" stroke="#140500" strokeWidth="9" strokeLinecap="round" />
          <path d="M77 66c-3-4-5-8-3-9s4 2 5 4l-1-9c0-3 4-3 4 0l1 7 2-8c1-3 4-2 4 1l-2 8 3-4c2-2 4 0 3 2l-5 9c-2 4-8 4-11-1Z" fill="#F7DFC9" stroke="#140500" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
