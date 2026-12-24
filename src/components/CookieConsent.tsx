'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import s from './wspolne/wspolne.module.css';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const baner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  // Wysokość banera dla elementów przypiętych do dołu ekranu (postać Ady).
  useEffect(() => {
    const el = baner.current;
    if (!visible || !el) return;
    const html = document.documentElement;
    const o = new ResizeObserver(() => html.style.setProperty('--baner-cookies', `${el.offsetHeight}px`));
    o.observe(el);
    return () => { o.disconnect(); html.style.removeProperty('--baner-cookies'); };
  }, [visible]);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div ref={baner} className={s.cookies}>
      <div className={s.cookiesKarta}>
        <p>
          Google Maps może zapisywać pliki cookies. Nie używamy własnych cookies ani
          narzędzi analitycznych. Szczegóły w{' '}
          <Link href="/polityka-prywatnosci" className={s.odnosnik}>
            Polityce Prywatności
          </Link>.
        </p>
        <button type="button" onClick={accept} className={s.cookiesPrzycisk}>
          Rozumiem
        </button>
      </div>
    </div>
  );
}
