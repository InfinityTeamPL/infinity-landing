// Wspólne elementy podstron w stylu strony głównej. Bez stanu i bez 'use client',
// więc działają w komponentach serwerowych i klienckich. Style: wspolne.module.css.
import type { ReactNode } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import s from './wspolne.module.css';

export { s as style };

export interface Odnosnik {
  label: string;
  href: string;
}

function DaneStrukturalne({ dane }: { dane: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dane) }} />;
}

/** Widoczna ścieżka nawigacji. Dane BreadcrumbList strona podaje osobno. */
export function SciezkaNawigacji({ linki, tutaj }: { linki: Odnosnik[]; tutaj?: string }) {
  return (
    <nav aria-label="Ścieżka nawigacji" className={s.okruszki}>
      <ol>
        {linki.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
        {tutaj && <li aria-current="page">{tutaj}</li>}
      </ol>
    </nav>
  );
}

/** Rama podstrony: tło, ścieżka nawigacji, <main id="tresc"> i stopka. */
export function Podstrona({
  sciezka = [],
  tutaj,
  dane,
  children,
}: {
  /** Strony nadrzędne poza stroną główną, która jest dodawana zawsze */
  sciezka?: Odnosnik[];
  tutaj?: string;
  /** JSON-LD strony */
  dane?: object;
  children: ReactNode;
}) {
  return (
    <div className={s.podstrona} data-podstrona="">
      {dane && <DaneStrukturalne dane={dane} />}
      <header className="print:hidden">
        <SciezkaNawigacji linki={[{ label: 'Strona główna', href: '/' }, ...sciezka]} tutaj={tutaj} />
      </header>
      <main id="tresc" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

/** H1, wprowadzenie i miejsce na przyciski (children). */
export function NaglowekStrony({
  tytul,
  lead,
  nad,
  dlugi = false,
  children,
}: {
  tytul: ReactNode;
  lead?: ReactNode;
  /** Drobna linia nad tytułem, np. data */
  nad?: ReactNode;
  /** Mniejszy stopień pisma dla tytułów w formie zdania */
  dlugi?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={s.naglowek}>
      {nad && <p className={s.mono} style={{ marginBottom: '1rem' }}>{nad}</p>}
      <h1 className={dlugi ? s.h1Dlugi : s.h1}>{tytul}</h1>
      {(lead || children) && (
        <div className={s.naglowekDol}>
          {lead && <p className={s.lead}>{lead}</p>}
          {children && <div className={s.akcje}>{children}</div>}
        </div>
      )}
    </div>
  );
}

/** Sekcja „nagłówek po lewej, treść po prawej”. `artykul`: nagłówek krojem tekstowym. */
export function Wiersz({ tytul, artykul = false, children }: {
  tytul?: ReactNode;
  artykul?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={s.wiersz}>
      <div className={s.wierszSiatka}>
        {tytul && <h2 className={artykul ? s.h2Tekst : s.h2Wiersz}>{tytul}</h2>}
        <div className={tytul ? s.tresc : `${s.tresc} ${s.samaTresc}`}>{children}</div>
      </div>
    </section>
  );
}

/** Sekcja z dużym nagłówkiem nad treścią na całą szerokość. */
export function Sekcja({ tytul, opis, children }: { tytul: ReactNode; opis?: ReactNode; children: ReactNode }) {
  return (
    <section className={s.sekcja}>
      <div className={s.naglowekSekcji}>
        <h2 className={s.h2}>{tytul}</h2>
        {opis && <p className={s.opisSekcji}>{opis}</p>}
      </div>
      {children}
    </section>
  );
}

const WARIANTY = {
  jasny: s.przyciskJasny,
  ciemny: s.przyciskCiemny,
  obrys: s.przyciskObrys,
  obrysCiemny: s.przyciskObrysCiemny,
} as const;

export function Przycisk({
  href,
  wariant = 'jasny',
  zewnetrzny = false,
  children,
}: {
  href: string;
  wariant?: keyof typeof WARIANTY;
  zewnetrzny?: boolean;
  children: ReactNode;
}) {
  if (zewnetrzny) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={WARIANTY[wariant]}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={WARIANTY[wariant]}>
      {children}
    </Link>
  );
}

export function ListaCech({ pozycje }: { pozycje: ReactNode[] }) {
  return (
    <ul className={s.cechy}>
      {pozycje.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  );
}

export interface DaneTabeli {
  opis: string;
  kolumny: string[];
  wiersze: string[][];
  przypis?: string;
}

/** Twarde spacje w kwotach, żeby „4 990 zł” nie łamało się w połowie. */
const bezLamania = (t: string) => t.replace(/(\d) (?=\d{3}(?!\d)|zł)/g, '$1\u00a0');

/** Tabela porównawcza. Na telefonie wiersz staje się kartą z etykietami kolumn. */
export function Tabela({ opis, kolumny, wiersze, przypis }: DaneTabeli) {
  return (
    <figure className={s.tabelaRama}>
      <table className={s.tabela}>
        <caption>{opis}</caption>
        <thead>
          <tr>{kolumny.map((k) => <th key={k} scope="col">{k}</th>)}</tr>
        </thead>
        <tbody>
          {wiersze.map(([nazwa, ...reszta]) => (
            <tr key={nazwa}>
              <th scope="row">{nazwa}</th>
              {reszta.map((w, i) => <td key={i} data-kolumna={kolumny[i + 1]}>{bezLamania(w)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {przypis && <figcaption>{przypis}</figcaption>}
    </figure>
  );
}

/** Strony, na których sprawdziliśmy podane fakty. */
export function Zrodla({ zrodla }: { zrodla: Odnosnik[] }) {
  return (
    <Wiersz tytul="Źródła" artykul>
      <ul className={s.zrodla}>
        {zrodla.map((z) => (
          <li key={z.href}>
            <a href={z.href} target="_blank" rel="noopener noreferrer" className={s.odnosnik}>{z.label}</a>
          </li>
        ))}
      </ul>
    </Wiersz>
  );
}

export function Kroki({ kroki }: { kroki: { name: string; text: string }[] }) {
  return (
    <ol className={s.krokiNumerowane}>
      {kroki.map((k) => (
        <li key={k.name} className={s.krokNumerowany}>
          <div>
            <h3 className={s.h3}>{k.name}</h3>
            <p>{k.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Lista podstron jako wiersze-plakaty: H2 po lewej, opis po prawej. */
export function WierszeLinkow({ pozycje, dalej, maly = false }: {
  pozycje: { href: string; tytul: string; opis: string; nad?: ReactNode; tagi?: string[] }[];
  /** Napis pod opisem, np. „Zobacz szczegóły” */
  dalej: string;
  maly?: boolean;
}) {
  return (
    <div className={`${s.wiersz} ${s.listaWierszy}`}>
      {pozycje.map((p) => (
        <Link key={p.href} href={p.href} className={maly ? s.wierszLinkMaly : s.wierszLink}>
          {p.nad && <p className={s.uslugaEtykieta}>{p.nad}</p>}
          <h2 className={s.uslugaTytul}>{p.tytul}</h2>
          <div className={s.uslugaOpis}>
            <p>{p.opis}</p>
            {p.tagi && (
              <ul>
                {p.tagi.map((t) => <li key={t} className={s.plakietka}>{t}</li>)}
              </ul>
            )}
            <span className={s.dalej}>{dalej}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Siatka kart z włosowymi liniami. */
export function Moduly({ pozycje }: { pozycje: { title: string; description: ReactNode }[] }) {
  return (
    <div className={s.modulyPodstrony}>
      {pozycje.map((p) => (
        <div key={p.title} className={s.modul}>
          <h3 className={s.h3}>{p.title}</h3>
          <p className={s.modulOpis}>{p.description}</p>
        </div>
      ))}
    </div>
  );
}

/** Krótkie punkty w trzech kolumnach z pomarańczową kreską. */
export function Wyrozniki({ pozycje }: { pozycje: { title: string; text: string }[] }) {
  return (
    <div className={s.wyrozniki}>
      {pozycje.map((p) => (
        <div key={p.title} className={s.wyroznik}>
          <h3 className={s.h3}>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </div>
  );
}

/** FAQ na <details>: pełna treść w HTML, zero JS. */
export function Faq({ tytul = 'Częste pytania', pytania }: {
  tytul?: string;
  pytania: { question: string; answer: string }[];
}) {
  return (
    <Sekcja tytul={tytul}>
      <div className={s.faq}>
        {pytania.map((f) => (
          <details key={f.question} className={s.faqPozycja}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </Sekcja>
  );
}

export function Pigulki({ linki }: { linki: Odnosnik[] }) {
  return (
    <div className={s.pigulki}>
      {linki.map((l) => (
        <Link key={l.href + l.label} href={l.href} className={s.pigulka}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}

export function ZobaczTakze({ linki }: { linki?: Odnosnik[] }) {
  if (!linki?.length) return null;
  return (
    <Wiersz tytul="Zobacz także">
      <Pigulki linki={linki} />
    </Wiersz>
  );
}

/** Zamknięcie strony zaproszeniem do kontaktu. Jedyny gradient na podstronie. */
export function PasKontaktu({ tytul, opis, children }: { tytul: string; opis: ReactNode; children: ReactNode }) {
  return (
    <section className={s.pas}>
      <div className={s.pasWnetrze}>
        <h2 className={s.h2Pas}>{tytul}</h2>
        <div className={s.pasTekst}>
          <p>{opis}</p>
          <div className={s.akcje}>{children}</div>
        </div>
      </div>
    </section>
  );
}
