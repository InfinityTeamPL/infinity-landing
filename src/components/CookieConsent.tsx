'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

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
    <div className="fixed bottom-0 left-0 right-0 z-[9999] p-4 md:p-6">
      {/* dark = dotychczasowy wygląd (default), light = biała karta hairline */}
      <style dangerouslySetInnerHTML={{ __html: `
        .cc-card {
          background: var(--surface-1);
        }
        [data-theme="light"] .cc-card.cc-card {
          background: #ffffff;
          border-color: var(--border-soft);
          box-shadow: var(--shadow-card-hover);
        }
        /* Strona główna ma własną paletę: czerń, kość i pomarańcz zamiast granatu */
        body:has([data-strona-glowna]) .cc-card.cc-card {
          background: #0d0b0a;
          border-color: rgba(247, 241, 234, 0.16);
          border-radius: 0;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
        body:has([data-strona-glowna]) .cc-card p {
          color: #F7F1EA;
        }
        body:has([data-strona-glowna]) .cc-link {
          color: #F37E1C;
        }
        body:has([data-strona-glowna]) .cc-link:hover {
          color: #F7F1EA;
        }
        body:has([data-strona-glowna]) .cc-btn.cc-btn {
          background: #F37E1C;
          color: #140500 !important;
          border-radius: 0;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        body:has([data-strona-glowna]) .cc-btn.cc-btn:hover {
          background: #F7F1EA;
        }
      ` }} />
      <div className="cc-card max-w-4xl mx-auto backdrop-blur-md border border-[#2E4AAD]/40 rounded-2xl p-5 md:p-6 shadow-2xl shadow-black/40">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1 text-sm text-white/80 leading-relaxed">
            <p>
              Ta strona korzysta z usług zewnętrznych (Google Maps), które mogą zapisywać
              pliki cookies na Twoim urządzeniu. Nie stosujemy własnych plików cookies ani
              narzędzi analitycznych. Szczegóły znajdziesz w naszej{' '}
              <Link href="/polityka-prywatnosci" className="cc-link text-[#7B9BDB] underline hover:text-white">
                Polityce Prywatności
              </Link>.
            </p>
          </div>
          <button
            onClick={accept}
            className="cc-btn shrink-0 px-6 py-2.5 bg-[#2E4AAD] hover:bg-[#1A2461] text-white text-sm font-semibold rounded-lg transition-colors"
            style={{ color: '#fff' }}
          >
            Rozumiem
          </button>
        </div>
      </div>
    </div>
  );
}
