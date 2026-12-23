/* /akademia — hub Akademii AI: Claude, Codex, agenci i voiceboty. */

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import Footer from '@/components/Footer';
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
    <div className="min-h-screen relative" style={{ background: 'var(--bg-page)', color: 'var(--fg)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="max-w-3xl mx-auto px-6 pt-8 pb-2">
        <Link
          href="/"
          className="flex items-center gap-2 py-1.5 text-sm text-white/60 hover:text-white transition-colors w-fit"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          Strona główna
        </Link>
      </header>

      <main id="tresc" tabIndex={-1} className="max-w-3xl mx-auto px-6 pb-20">
        <span
          className="inline-block text-xs uppercase tracking-widest font-medium mt-10 mb-4"
          style={{ color: 'var(--accent-text)' }}
        >
          Kurs bezpłatny, bez zapisu
        </span>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ letterSpacing: '-0.022em' }}>
          Akademia AI: Claude, Codex i agenci od podstaw
        </h1>
        <p className="text-lg text-white/70 leading-relaxed mb-6 max-w-2xl">
          Kurs po polsku dla osób, które chcą zacząć same, bez zaplecza technicznego. Pokazujemy, co wybrać,
          co wpisać i czego nie wklejać do czatu. Kto szuka wiedzy o voicebotach, znajdzie ją w dwóch
          kolejnych ścieżkach.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50 mb-12">
          <span>
            <strong className="text-white/80">{LESSONS.length} lekcji</strong> w kursie
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            około {TOTAL_MINUTES()} minut czytania
          </span>
          <span>Nie trzeba zostawiać adresu</span>
        </div>

        {TRACKS.map((track) => {
          const lekcje = getTrackLessons(track.id);
          if (lekcje.length === 0) return null;
          return (
            <section key={track.id} id={track.id} className="mb-14 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-2" style={{ letterSpacing: '-0.015em' }}>
                Ścieżka: {track.name}
              </h2>
              <p className="text-[15.5px] text-white/60 leading-relaxed mb-6 max-w-2xl">
                {track.lead}
              </p>

              <ol className="space-y-5">
                {lekcje.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`/akademia/${l.slug}`}
                      className="flex gap-5 rounded-2xl p-6 transition-transform hover:-translate-y-0.5"
                      style={{
                        background: 'var(--surface-1)',
                        border: '1px solid var(--border-soft)',
                        boxShadow: 'var(--shadow-card, none)',
                      }}
                    >
                      <span
                        className="text-sm font-mono pt-0.5 flex-shrink-0"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {String(lessonPosition(l)).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">
                        <span
                          className="block text-lg font-bold mb-2"
                          style={{ letterSpacing: '-0.012em' }}
                        >
                          {l.title}
                        </span>
                        <span className="block text-sm text-white/60 leading-relaxed mb-3">
                          {l.lead}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
                          <Clock className="w-3.5 h-3.5" />
                          {readingMinutes(l)} min
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}

        <section
          className="mt-14 rounded-2xl p-7"
          style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)' }}
        >
          <h2 className="text-xl font-bold mb-3">Dla kogo jest ten kurs</h2>
          <p className="text-[16px] text-white/70 leading-[1.75] mb-4">
            Pierwsza ścieżka jest dla osób, które słyszały o Claude i Codexie, ale nie wiedzą, od czego
            zacząć. Nie trzeba umieć programować. Wystarczy komputer i jedno powtarzalne zadanie, które
            zabiera Ci czas.
          </p>
          <p className="text-[16px] text-white/70 leading-[1.75]">
            Dwie kolejne są dla firm, do których dużo się dzwoni. W kilku lekcjach piszemy wprost, kiedy
            voicebota lepiej odpuścić.
          </p>
        </section>

        <section
          className="mt-4 rounded-2xl p-7"
          style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)' }}
        >
          <h2 className="text-xl font-bold mb-3">Voicebot w Twojej branży</h2>
          <p className="text-[16px] text-white/70 leading-[1.75] mb-5">
            Ostatnia ścieżka kursu uczy projektowania rozmowy w konkretnej branży: co agent mówi
            i kiedy oddaje słuchawkę. Strony branżowe odpowiadają na inne pytanie, czyli jak wygląda
            u nas wdrożenie i ile kosztuje. Jeśli szukacie tego drugiego, zacznijcie stąd.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
            {[
              { label: 'Przychodnie i gabinety', href: '/branze/voicebot-dla-przychodni' },
              { label: 'Transport i przewoźnicy', href: '/branze/voicebot-dla-transportu' },
              { label: 'Salony i warsztaty', href: '/branze/voicebot-dla-salonow' },
              { label: 'Restauracje', href: '/branze/voicebot-dla-gastronomii' },
              { label: 'Biura nieruchomości', href: '/branze/voicebot-dla-nieruchomosci' },
              { label: 'Administracja publiczna', href: '/branze/ai-dla-administracji' },
              { label: 'Wszystkie branże', href: '/branze' },
            ].map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="inline-block py-1 hover:underline"
                style={{ color: 'var(--accent-text)' }}
              >
                {b.label}
              </Link>
            ))}
          </div>
        </section>

        <section
          className="mt-4 rounded-2xl p-7"
          style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)' }}
        >
          <h2 className="text-xl font-bold mb-3">Wolisz przećwiczyć to z kimś?</h2>
          <p className="text-[16px] text-white/70 leading-[1.75] mb-4">
            Uczymy zespoły pracy z Claude i Codexem na ich własnych zadaniach. Napisz, ile osób ma wziąć
            udział i co zabiera Wam najwięcej czasu.
          </p>
          <Link href="/#kontakt" className="inline-block py-1 hover:underline" style={{ color: 'var(--accent-text)' }}>
            Napisz do nas
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
