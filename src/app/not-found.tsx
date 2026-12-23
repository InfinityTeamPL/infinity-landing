import type { Metadata } from 'next';
import Link from 'next/link';
import { NaglowekStrony, Podstrona, Przycisk, style } from '@/components/wspolne';

export const metadata: Metadata = {
  title: 'Nie znaleziono strony',
  robots: { index: false, follow: true },
};

// Ścieżki ratunkowe — 404 ma odzyskiwać ruch, a nie kończyć wizytę
const RESCUE = [
  { href: '/uslugi', label: 'Usługi AI', desc: 'Agenci głosowi, chatboty, automatyzacja procesów' },
  { href: '/branze', label: 'Branże', desc: 'Przychodnie, rekrutacja, transport, administracja' },
  { href: '/cennik', label: 'Cennik', desc: 'Ile kosztuje wdrożenie i utrzymanie agenta' },
  { href: '/case-studies', label: 'Realizacje', desc: 'Co zbudowaliśmy i czego możesz dotknąć' },
  { href: '/blog', label: 'Blog', desc: 'Koszty, porównania i przewodniki krok po kroku' },
  { href: '/slownik', label: 'Słownik AI', desc: 'Pojęcia wyjaśnione bez żargonu' },
];

export default function NotFound() {
  return (
    <Podstrona>
      <NaglowekStrony
        nad="Błąd 404"
        tytul="Tej strony tu nie ma"
        lead="Adres mógł się zmienić albo w linku wkradła się literówka. Poniżej miejsca, do których najczęściej prowadzą nasze strony, coś z tego pewnie jest tym, czego szukasz."
      >
        <Przycisk href="/">Wróć na stronę główną</Przycisk>
      </NaglowekStrony>

      <div className={style.wiersz}>
        <div className={style.modulyPodstrony}>
          {RESCUE.map((r) => (
            <Link key={r.href} href={r.href} className={style.modulLink}>
              <span className={style.h3}>{r.label}</span>
              <span className={style.modulOpis}>{r.desc}</span>
            </Link>
          ))}
        </div>
        <p className={style.podSiatka}>
          albo{' '}
          <Link href="/#kontakt" className={style.odnosnik}>
            napisz do nas
          </Link>
          , jeśli trafiłeś tu z naszego linku. Poprawimy go.
        </p>
      </div>
    </Podstrona>
  );
}
