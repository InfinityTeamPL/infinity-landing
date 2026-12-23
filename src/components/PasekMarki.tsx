'use client';

// Pasek marki na podstronach: ten sam znak i menu co na stronie głównej oraz
// przycisk do kontaktu. Strona główna ma własny pasek, więc tam się nie pokazuje.
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import s from './wspolne/wspolne.module.css';

const MenuPodstrony = dynamic(() => import('./wspolne/MenuPodstrony'), { ssr: false });

export default function PasekMarki() {
  const sciezka = usePathname();
  if (sciezka === '/') return null;

  return (
    <>
      <div className={s.pasek}>
        <Link href="/" className={s.pasekLogo} aria-label="Infinity Tech, strona główna">
          <span className={s.pasekZnak} aria-hidden="true" />
          <span className={s.pasekNapis}>Infinity</span>
        </Link>
        <Link href="/#kontakt" className={s.pasekKontakt}>
          Umów konsultację
        </Link>
      </div>
      <MenuPodstrony />
    </>
  );
}
