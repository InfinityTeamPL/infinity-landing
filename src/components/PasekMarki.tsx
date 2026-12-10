'use client';

// Pasek marki na podstronach: ten sam znak i napis INFINITY co na stronie
// głównej oraz przycisk do kontaktu. Strona główna i kalkulator mają własny
// pasek z menu, więc tam się nie pokazuje.
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const BEZ_PASKA = ['/', '/kalkulator'];

export default function PasekMarki() {
  const sciezka = usePathname();
  if (!sciezka || BEZ_PASKA.includes(sciezka)) return null;

  return (
    <div className="pasek-marki">
      <Link href="/" className="pasek-marki__logo" aria-label="Infinity Tech, strona główna">
        <span className="pasek-marki__znak" aria-hidden="true" />
        <span className="pasek-marki__napis">Infinity</span>
      </Link>
      <Link href="/#kontakt" className="pasek-marki__cta">
        Umów konsultację
      </Link>
    </div>
  );
}
