import Link from 'next/link';
import {
  Faq, Kroki, ListaCech, NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Sekcja, Wiersz, ZobaczTakze, style,
} from '@/components/wspolne';
import { AUTOR } from '@/lib/autor';

/* =========================================================
   BlogArticle — szablon artykułu na /blog/*. Server component,
   spójny wizualnie z SeoLanding. JSON-LD: Article + Breadcrumb
   (+ FAQPage / HowTo, jeśli artykuł je ma).
   ========================================================= */

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  link?: { label: string; href: string };
  bullets?: string[];
}

export interface BlogArticleContent {
  path: string;             // np. '/blog/agent-ai-a-chatbot'
  title: string;            // H1
  description: string;      // zajawka pod H1 (i do JSON-LD)
  datePublished: string;    // 'YYYY-MM-DD'
  dateModified?: string;    // 'YYYY-MM-DD', gdy tekst został zaktualizowany
  sections: ArticleSection[];
  howTo?: { title: string; steps: { name: string; text: string }[] };
  faq?: { question: string; answer: string }[];
  related?: { label: string; href: string }[];
  sources?: { label: string; href: string }[]; // strony, na których sprawdziliśmy podane fakty
  ctaHeading: string;
  ctaSub: string;
}

const BASE = 'https://www.infinityteam.io';

function buildJsonLd(c: BlogArticleContent) {
  const graph: object[] = [
    {
      '@type': 'Article',
      headline: c.title,
      description: c.description,
      datePublished: c.datePublished,
      dateModified: c.dateModified ?? c.datePublished,
      inLanguage: 'pl-PL',
      author: {
        '@type': 'Person',
        name: AUTOR.imie,
        url: AUTOR.profil,
        worksFor: { '@type': 'Organization', name: AUTOR.firma, url: BASE },
      },
      publisher: { '@type': 'Organization', name: 'Infinity Tech', url: BASE },
      mainEntityOfPage: `${BASE}${c.path}`,
      ...(c.sources && { citation: c.sources.map((z) => z.href) }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
        { '@type': 'ListItem', position: 3, name: c.title, item: `${BASE}${c.path}` },
      ],
    },
  ];
  if (c.faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  if (c.howTo) {
    graph.push({
      '@type': 'HowTo',
      name: c.howTo.title,
      step: c.howTo.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export default function BlogArticle({ content }: { content: BlogArticleContent }) {
  const c = content;
  const displayDate = c.dateModified ?? c.datePublished;
  const dateLabel = new Date(displayDate + 'T00:00:00').toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Podstrona sciezka={[{ label: 'Blog', href: '/blog' }]} dane={buildJsonLd(c)}>
      <article>
        <NaglowekStrony
          dlugi
          nad={<>{c.dateModified ? 'Aktualizacja ' : 'Opublikowano '}<time dateTime={displayDate}>{dateLabel}</time>{' · '}<a className={style.odnosnik} href={AUTOR.profil} target="_blank" rel="noopener noreferrer author">{AUTOR.imie}</a>, {AUTOR.firma}</>}
          tytul={c.title}
          lead={c.description}
        />

        {c.sections.map((s, i) => (
          <Wiersz key={i} tytul={s.heading} artykul>
            {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            {s.link && <p><Link className={style.odnosnik} href={s.link.href}>{s.link.label}</Link></p>}
            {s.bullets && <ListaCech pozycje={s.bullets} />}
          </Wiersz>
        ))}

        {c.howTo && (
          <Sekcja tytul={c.howTo.title}>
            <Kroki kroki={c.howTo.steps} />
          </Sekcja>
        )}

        {c.sources && c.sources.length > 0 && (
          <Wiersz tytul="Źródła" artykul>
            <ul className={style.zrodla}>
              {c.sources.map((z) => (
                <li key={z.href}>
                  <a href={z.href} target="_blank" rel="noopener noreferrer" className={style.odnosnik}>{z.label}</a>
                </li>
              ))}
            </ul>
          </Wiersz>
        )}

        {c.faq && <Faq pytania={c.faq} />}
        <ZobaczTakze linki={c.related} />

        <PasKontaktu tytul={c.ctaHeading} opis={c.ctaSub}>
          <Przycisk href="/#kontakt" wariant="ciemny">Umów bezpłatną konsultację</Przycisk>
        </PasKontaktu>
      </article>
    </Podstrona>
  );
}
