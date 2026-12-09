'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import s from './strona-glowna.module.css';
import { HERO } from './tresc';

// Karta w hero: co kilka sekund pokazuje krótką scenę z kolejnej naszej
// aplikacji. Sceny to małe, tekstowe animacje: wiersze wchodzą po kolei,
// bez wideo i bez obrazków, żeby hero ładował się tak samo szybko jak przedtem.
// Dane w scenach są przykładowe, jak w demach na aisoftware.business.

type Wiersz = { kto?: string; tekst: string; akcent?: boolean };

type Scena = {
  id: string;
  produkt: string;
  tytul: string;
  wiersze: Wiersz[];
  rodzaj: 'rozmowa' | 'lista' | 'pole';
  link?: { href: string; tekst: string };
};

const SCENY: Scena[] = [
  {
    id: 'pks',
    produkt: 'Asystent głosowy · PKS Gryfice',
    tytul: '„O której jest autobus z Gryfic do Pobierowa?”',
    rodzaj: 'rozmowa',
    wiersze: [
      { kto: 'agent', tekst: 'Szukam w rozkładzie: 6 przystanków, 276 kursów.' },
      { kto: 'agent', tekst: 'Podaję godziny i dni kursowania.' },
      { kto: 'agent', tekst: 'Jak czegoś nie ma, mówię, że nie ma.', akcent: true },
    ],
    link: { href: HERO.demoUrl, tekst: 'Porozmawiaj z demo' },
  },
  {
    id: 'invopay',
    produkt: 'InvoPay · KSeF 2.0',
    tytul: 'Od faktury do paczki',
    rodzaj: 'lista',
    wiersze: [
      { kto: 'Faktury z KSeF', tekst: '2 949,24 zł' },
      { kto: 'Wypłaty', tekst: '9 970,00 zł' },
      { kto: 'Podatki', tekst: '11 532,00 zł' },
      { kto: 'Nowy rachunek dostawcy', tekst: 'czeka na sprawdzenie', akcent: true },
    ],
    link: { href: 'https://invopay.pl', tekst: 'invopay.pl' },
  },
  {
    id: 'zlecmito',
    produkt: 'Zleć Mi To · asystentka Ada',
    tytul: 'Rozmowa zamiast formularza',
    rodzaj: 'rozmowa',
    wiersze: [
      { kto: 'klient', tekst: 'Cieknie mi kran w kuchni.' },
      { kto: 'Ada', tekst: 'W jakim mieście i na kiedy potrzebujesz hydraulika?' },
      { kto: 'klient', tekst: 'W Zamościu, najlepiej w tym tygodniu.' },
      { kto: 'Ada', tekst: 'Mam miejsce i termin. Jaki budżet podać fachowcom?', akcent: true },
    ],
    link: { href: 'https://zlecmi.to', tekst: 'zlecmi.to' },
  },
  {
    id: 'superkadrowa',
    produkt: 'Superkadrowa · kadrowa AI',
    tytul: 'Odpowiedź z podstawą prawną',
    rodzaj: 'rozmowa',
    wiersze: [
      { kto: 'kadry', tekst: 'Ile dni urlopu ma pracownik po 10 latach pracy?' },
      { kto: 'Janina', tekst: '26 dni w roku kalendarzowym.' },
      { kto: 'Janina', tekst: 'Podstawa: art. 154 § 1 pkt 2 Kodeksu pracy.', akcent: true },
    ],
    link: { href: 'https://superkadrowa.pl', tekst: 'superkadrowa.pl' },
  },
  {
    id: 'agriclaw',
    produkt: 'AgriClaw · cyfrowy agronom',
    tytul: 'Analiza pola z satelity',
    rodzaj: 'pole',
    wiersze: [
      { kto: 'satelita', tekst: 'zdjęcie pola, radar, wilgotność gleby' },
      { kto: 'WhatsApp', tekst: 'Sprawdź fragment pola o słabszej kondycji.', akcent: true },
    ],
    link: { href: 'https://agripol.xyz', tekst: 'agripol.xyz' },
  },
  {
    id: 'jasiel',
    produkt: 'PGZK-Jasiel · transport',
    tytul: 'Tankowanie poza normą',
    rodzaj: 'lista',
    wiersze: [
      { kto: 'Pojemność baku', tekst: '300 l' },
      { kto: 'Zapis tankowania', tekst: '382 l' },
      { kto: 'Do sprawdzenia', tekst: '+82 l', akcent: true },
    ],
  },
  {
    id: 'clawlabs',
    produkt: 'ClawLabs · platforma agentów',
    tytul: 'Agent w chmurze w ~60 sekund',
    rodzaj: 'lista',
    wiersze: [
      { kto: 'serwer', tekst: 'osobna instancja ✓' },
      { kto: 'model', tekst: 'wybór z 35+ ✓' },
      { kto: 'kanały', tekst: '13 kanałów komunikacji ✓' },
      { kto: 'agent', tekst: 'gotowy do pracy', akcent: true },
    ],
    link: { href: 'https://clawlabs.pro', tekst: 'clawlabs.pro' },
  },
];

const CZAS_SCENY = 6500;

export default function KartaProjektow({ ograniczony }: { ograniczony: boolean }) {
  const [aktywna, setAktywna] = useState(0);
  const [wstrzymana, setWstrzymana] = useState(false);
  const [widoczna, setWidoczna] = useState(true);
  const [recznie, setRecznie] = useState(false);
  const karta = useRef<HTMLDivElement>(null);

  // Nie kręcimy sceną, której nikt nie widzi: poza ekranem albo w ukrytej karcie przeglądarki.
  useEffect(() => {
    const el = karta.current;
    if (!el) return;
    const io = new IntersectionObserver(([w]) => setWidoczna(w.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const gra = !ograniczony && !wstrzymana && widoczna;

  useEffect(() => {
    if (!gra) return;
    const t = window.setTimeout(() => {
      if (document.visibilityState === 'visible') setAktywna((a) => (a + 1) % SCENY.length);
    }, CZAS_SCENY);
    return () => window.clearTimeout(t);
  }, [gra, aktywna]);

  const wybierz = useCallback((i: number) => {
    setRecznie(true);
    setAktywna(i);
  }, []);

  const scena = SCENY[aktywna];

  return (
    <div
      ref={karta}
      className={s.projekty}
      data-gra={gra ? 'tak' : 'nie'}
      role="region"
      aria-roledescription="karuzela"
      aria-label="Nasze aplikacje w działaniu"
      onMouseEnter={() => setWstrzymana(true)}
      onMouseLeave={() => setWstrzymana(false)}
      onFocus={() => setWstrzymana(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setWstrzymana(false);
      }}
    >
      {/* key: każda zmiana sceny montuje ją od nowa, więc animacje wierszy startują od zera */}
      <div
        key={scena.id}
        className={s.scena}
        data-rodzaj={scena.rodzaj}
        aria-live={recznie ? 'polite' : 'off'}
      >
        <p className={s.scenaProdukt}>{scena.produkt}</p>
        <p className={s.scenaTytul}>{scena.tytul}</p>
        {scena.rodzaj === 'pole' && <div className={s.scenaPole} aria-hidden="true" />}
        <ul className={s.scenaWiersze}>
          {scena.wiersze.map((w, i) => (
            <li
              key={i}
              className={w.akcent ? s.scenaAkcent : undefined}
              style={{ animationDelay: `${(scena.rodzaj === 'pole' ? 1500 : 350) + i * 700}ms` }}
            >
              {w.kto && <span className={s.scenaKto}>{w.kto}</span>}
              <span>{w.tekst}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={s.projektyDol}>
        {scena.link ? (
          <a href={scena.link.href} target="_blank" rel="noopener noreferrer" className={s.projektyLink}>
            {scena.link.tekst}
          </a>
        ) : (
          <a href="#realizacje" className={s.projektyLink}>
            Zobacz realizacje
          </a>
        )}
        <div className={s.kropki}>
          {SCENY.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className={s.kropka}
              aria-label={`Pokaż: ${sc.produkt}`}
              aria-current={i === aktywna ? 'true' : undefined}
              onClick={() => wybierz(i)}
            >
              {i === aktywna && gra && (
                <span className={s.kropkaPostep} style={{ animationDuration: `${CZAS_SCENY}ms` }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
