/* /akademia — hub Akademii AI: Claude, Codex, agenci i voiceboty. */

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  NaglowekStrony, PasKontaktu, Pigulki, Podstrona, Przycisk, Wiersz, style,
} from '@/components/wspolne';
import { LESSONS, TRACKS, TOTAL_MINUTES, readingMinutes, getTrackLessons, lessonPosition } from '@/lib/akademia';

const BASE = 'https://www.infinityteam.io';

export const metadata: Metadata = {
  title: 'Akademia AI: kurs Claude i Codex po polsku, za darmo',
  description:
    'Bezpłatny kurs po polsku: Claude i Codex od podstaw, pierwszy agent AI, MCP i bezpieczne dane firmy. Osobna ścieżka o voicebotach. Bez zapisu.',
  alternates: { canonical: '/akademia' },
  openGraph: {
    title: 'Akademia AI: Claude, Codex i agenci od podstaw',
    description:
      'Lekcje po polsku dla osób, które chcą same zacząć z Claude i Codexem. Z gotowymi poleceniami do skopiowania.',
    url: `${BASE}/akademia`,
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Akademia AI', item: `${BASE}/akademia` },
      ],
    },
    {
      '@type': 'Course',
      name: 'Akademia AI: Claude, Codex, agenci i voiceboty',
      description:
        'Bezpłatny kurs po polsku o pracy z Claude i Codexem: wybór narzędzia, pierwsze zadanie, własny agent AI, MCP i ochrona danych firmy. Druga część uczy wdrażania voicebotów i projektowania rozmów telefonicznych.',
      url: `${BASE}/akademia`,
      inLanguage: 'pl-PL',
      isAccessibleForFree: true,
      provider: { '@type': 'Organization', name: 'Infinity Tech', url: BASE },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: `PT${TOTAL_MINUTES()}M`,
      },
      syllabusSections: LESSONS.map((l, i) => ({
        '@type': 'Syllabus',
        name: l.title,
        description: l.metaDescription,
        url: `${BASE}/akademia/${l.slug}`,
        position: i + 1,
      })),
    },
  ],
};

export default function AkademiaIndex() {
  return (
    <Podstrona tutaj="Akademia AI" dane={jsonLd}>
      <NaglowekStrony
        nad="Kurs bezpłatny, bez zapisu"
        tytul="Akademia AI: Claude, Codex i agenci od podstaw"
        lead="Kurs po polsku dla osób, które chcą zacząć same, bez zaplecza technicznego. Pokazujemy, co wybrać, co wpisać i czego nie wklejać do czatu. Kto szuka wiedzy o voicebotach, znajdzie ją w dwóch kolejnych ścieżkach."
      >
        <ul className={style.punkty}>
          <li><strong>{LESSONS.length} lekcji</strong> w kursie</li>
          <li>około {TOTAL_MINUTES()} minut czytania</li>
          <li>Nie trzeba zostawiać adresu</li>
        </ul>
      </NaglowekStrony>

      {TRACKS.map((track) => (
        <div key={track.id} id={track.id} className={style.kotwica}>
          <Wiersz tytul={track.name}>
            <p>{track.lead}</p>
            <ol className={style.lekcje}>
              {getTrackLessons(track.id).map((l) => (
                <li key={l.slug}>
                  <Link href={`/akademia/${l.slug}`}>
                    <span className={style.lekcjaNumer} aria-hidden="true">
                      {String(lessonPosition(l)).padStart(2, '0')}
                    </span>
                    <span>
                      <span className={style.lekcjaTytul}>{l.title}</span>
                      <span className={style.lekcjaOpis}>{l.lead}</span>
                      <span className={style.lekcjaCzas}>{readingMinutes(l)} min</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Wiersz>
        </div>
      ))}

      <Wiersz tytul="Dla kogo jest ten kurs">
        <p>
          Pierwsza ścieżka jest dla osób, które słyszały o Claude i Codexie, ale nie wiedzą, od czego
          zacząć. Nie trzeba umieć programować. Wystarczy komputer i jedno powtarzalne zadanie, które
          zabiera Ci czas.
        </p>
        <p>
          Dwie kolejne są dla firm, do których dużo się dzwoni. W kilku lekcjach piszemy wprost, kiedy
          voicebota lepiej odpuścić.
        </p>
      </Wiersz>

      <Wiersz tytul="Voicebot w Twojej branży">
        <p>
          Ostatnia ścieżka kursu uczy projektowania rozmowy w konkretnej branży: co agent mówi
          i kiedy oddaje słuchawkę. Strony branżowe odpowiadają na inne pytanie, czyli jak wygląda
          u nas wdrożenie i ile kosztuje. Jeśli szukacie tego drugiego, zacznijcie stąd.
        </p>
        <Pigulki
          linki={[
            { label: 'Przychodnie i gabinety', href: '/branze/voicebot-dla-przychodni' },
            { label: 'Transport i przewoźnicy', href: '/branze/voicebot-dla-transportu' },
            { label: 'Salony i warsztaty', href: '/branze/voicebot-dla-salonow' },
            { label: 'Restauracje', href: '/branze/voicebot-dla-gastronomii' },
            { label: 'Biura nieruchomości', href: '/branze/voicebot-dla-nieruchomosci' },
            { label: 'Administracja publiczna', href: '/branze/ai-dla-administracji' },
            { label: 'Wszystkie branże', href: '/branze' },
          ]}
        />
      </Wiersz>

      <PasKontaktu
        tytul="Wolisz przećwiczyć to z kimś?"
        opis="Uczymy zespoły pracy z Claude i Codexem na ich własnych zadaniach. Napisz, ile osób ma wziąć udział i co zabiera Wam najwięcej czasu."
      >
        <Przycisk href="/szkolenia" wariant="ciemny">Zobacz szkolenia dla firm</Przycisk>
      </PasKontaktu>
    </Podstrona>
  );
}
