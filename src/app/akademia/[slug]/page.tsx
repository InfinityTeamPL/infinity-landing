/* /akademia/[slug] — pojedyncza lekcja Akademii AI.
   Statycznie prerenderowana z każdego wpisu w LESSONS.
   Układ ze wspólnych komponentów podstron, jak na blogu. */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Faq, ListaCech, NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Wiersz, WierszeLinkow, ZobaczTakze, style,
} from '@/components/wspolne';
import {
  LESSONS,
  getLesson,
  getNeighbours,
  getTrack,
  getTrackLessons,
  readingMinutes,
} from '@/lib/akademia';

const BASE = 'https://www.infinityteam.io';

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const lesson = getLesson(params.slug);
  if (!lesson) return {};
  return {
    title: lesson.metaTitle,
    description: lesson.metaDescription,
    alternates: { canonical: `/akademia/${lesson.slug}` },
    openGraph: {
      title: lesson.metaTitle,
      description: lesson.metaDescription,
      url: `${BASE}/akademia/${lesson.slug}`,
      type: 'article',
      images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
    },
  };
}

function buildJsonLd(slug: string) {
  const lesson = getLesson(slug)!;
  const url = `${BASE}/akademia/${lesson.slug}`;
  const graph: object[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Akademia AI', item: `${BASE}/akademia` },
        { '@type': 'ListItem', position: 3, name: lesson.title, item: url },
      ],
    },
    {
      '@type': 'LearningResource',
      name: lesson.title,
      description: lesson.metaDescription,
      url,
      inLanguage: 'pl-PL',
      learningResourceType: 'Lekcja',
      educationalLevel: 'Poziom podstawowy',
      ...(lesson.updated ? { dateModified: lesson.updated } : {}),
      timeRequired: `PT${readingMinutes(lesson)}M`,
      isAccessibleForFree: true,
      teaches: lesson.takeaways,
      isPartOf: {
        '@type': 'Course',
        name: 'Akademia AI: Claude, Codex, agenci i voiceboty',
        url: `${BASE}/akademia`,
        provider: { '@type': 'Organization', name: 'Infinity Tech', url: BASE },
      },
    },
  ];
  if (lesson.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: lesson.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const lesson = getLesson(params.slug);
  if (!lesson) notFound();
  const { prev, next } = getNeighbours(lesson.slug);
  // Pozycja liczona w obrębie ścieżki. Globalne "z 10" przestało być prawdą,
  // gdy doszła druga ścieżka, a lekcja 13 z etykietą "z 10" wygląda na błąd.
  const rodzenstwo = getTrackLessons(lesson.track ?? 'podstawy');
  const pozycja = rodzenstwo.findIndex((l) => l.slug === lesson.slug) + 1;
  const oAI = lesson.track === 'claude-codex';
  const sciezka = getTrack(lesson.track ?? 'podstawy');

  const sasiedzi = [
    ...(prev ? [{ href: `/akademia/${prev.slug}`, tytul: prev.title, opis: prev.lead, nad: 'Poprzednia lekcja' }] : []),
    ...(next ? [{ href: `/akademia/${next.slug}`, tytul: next.title, opis: next.lead, nad: 'Następna lekcja' }] : []),
  ];

  return (
    <Podstrona sciezka={[{ label: 'Akademia AI', href: '/akademia' }]} dane={buildJsonLd(lesson.slug)}>
      <article>
        <NaglowekStrony
          dlugi
          nad={
            <>
              {sciezka?.name}: lekcja {pozycja} z {rodzenstwo.length} · {readingMinutes(lesson)} min czytania
              {lesson.updated && (
                <>
                  {' · '}Sprawdzone{' '}
                  <time dateTime={lesson.updated}>{lesson.updated.split('-').reverse().join('.')}</time>
                </>
              )}
            </>
          }
          tytul={lesson.title}
          lead={lesson.lead}
        />

        {lesson.sections.map((s) => (
          <Wiersz key={s.h2} tytul={s.h2} artykul>
            {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {s.list && <ListaCech pozycje={s.list} />}
            {s.prompt && (
              <figure className={style.polecenie}>
                <figcaption>{s.prompt.label}</figcaption>
                <pre tabIndex={0} aria-label={s.prompt.label}>{s.prompt.text}</pre>
              </figure>
            )}
          </Wiersz>
        ))}

        <Wiersz tytul="Co warto zapamiętać" artykul>
          <ListaCech pozycje={lesson.takeaways} />
        </Wiersz>

        {lesson.faq && lesson.faq.length > 0 && (
          <Faq pytania={lesson.faq.map(({ q, a }) => ({ question: q, answer: a }))} />
        )}
        <ZobaczTakze linki={lesson.related} />

        {lesson.sources && lesson.sources.length > 0 && (
          <Wiersz tytul="Źródła">
            <ul className={style.zrodla}>
              {lesson.sources.map((z) => (
                <li key={z.href}>
                  <a href={z.href} target="_blank" rel="noopener noreferrer" className={style.odnosnik}>
                    {z.label}
                  </a>
                </li>
              ))}
            </ul>
          </Wiersz>
        )}
      </article>

      <nav aria-label="Sąsiednie lekcje">
        <WierszeLinkow maly dalej="Czytaj lekcję" pozycje={sasiedzi} />
      </nav>

      <PasKontaktu
        tytul={oAI ? 'Chcesz przećwiczyć to na swoim zadaniu?' : 'Chcesz to przeliczyć na swoich danych?'}
        opis={
          oAI
            ? 'Uczymy zespoły pracy z Claude i Codexem na ich własnych zadaniach. Napisz, co chcesz zautomatyzować, a zaproponujemy zakres. Pierwsza rozmowa jest bezpłatna.'
            : 'Pierwsza rozmowa jest bezpłatna. Przejdziemy przez Wasz ruch telefoniczny i powiemy wprost, jeśli voicebot się u Was nie opłaca.'
        }
      >
        <Przycisk href="/#kontakt" wariant="ciemny">Umów bezpłatną konsultację</Przycisk>
      </PasKontaktu>
    </Podstrona>
  );
}
