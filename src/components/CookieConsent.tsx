'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import s from './wspolne/wspolne.module.css';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={s.cookies}>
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
