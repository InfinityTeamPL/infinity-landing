import Link from 'next/link';
import ConsultationPilot, { type ConsultationTopic } from '@/components/ConsultationPilot';
import {
  Faq, Kroki, ListaCech, Moduly, NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Sekcja, Tabela, Wiersz, ZobaczTakze, Zrodla, style,
  type DaneTabeli,
} from '@/components/wspolne';

/* =========================================================
   SeoLanding — wspólny szablon landingów SEO (/uslugi/*, /cennik,
   /branze/*). Server component: metadane i treść w HTML
   od pierwszego bajtu, FAQ na <details> (indeksowalne bez JS),
   JSON-LD (Service + FAQPage + BreadcrumbList) generowany z treści.
   Wygląd w całości z @/components/wspolne.
   ========================================================= */

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: DaneTabeli;
  link?: { label: string; href: string };
}

export interface UseCase {
  title: string;
  description: string;
}

export interface PriceRow {
  name: string;
  price: string;
  description: string;
}

export interface SeoLandingContent {
  /** Ścieżka strony, np. '/uslugi/agent-glosowy-ai' — do breadcrumb i JSON-LD */
  path: string;
  /** Data ostatniej zmiany treści 'YYYY-MM-DD': widoczna nad tytułem i w JSON-LD */
  updated?: string;
  breadcrumbLabel: string;
  h1: string;
  /** Akapit-definicja 40–55 słów — karmi featured snippet, zaraz pod H1 */
  lead: string;
  leadLink?: { label: string; href: string };
  sections: ContentSection[];
  /** Kroki "jak to działa / jak wdrażamy" — renderowane jako <ol>, JSON-LD HowTo */
  howTo?: { title: string; steps: HowToStep[] };
  useCases?: { title: string; items: UseCase[] };
  pricing?: { title: string; note?: string; link?: { href: string; label: string }; rows: PriceRow[] };
  /** Pokaż tabelę cen zaraz pod leadem zamiast pod treścią */
  pricingFirst?: boolean;
  /** Oferty do JSON-LD Service (ceny netto w PLN) */
  offers?: { name: string; minPrice: number; maxPrice?: number; unitText?: string }[];
  faq: FaqItem[];
  cta: { heading: string; sub: string };
  /** Nazwa usługi do JSON-LD Service (pomiń dla stron nie-usługowych) */
  serviceName?: string;
  serviceDescription?: string;
  /** Linki do powiązanych podstron — linkowanie wewnętrzne */
  related?: { label: string; href: string }[];
  /** Strony, na których sprawdziliśmy podane fakty */
  sources?: { label: string; href: string }[];
}

const BASE = 'https://www.infinityteam.io';

function breadcrumbs(c: SeoLandingContent) {
  const links = [{ label: 'Strona główna', href: '/' }];
  if (c.path.startsWith('/uslugi/')) links.push({ label: 'Usługi', href: '/uslugi' });
  if (c.path.startsWith('/branze/')) links.push({ label: 'Branże', href: '/branze' });
  return [...links, { label: c.breadcrumbLabel, href: c.path }];
}

function buildJsonLd(c: SeoLandingContent) {
  const graph: object[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs(c).map((link, index) => ({
        '@type': 'ListItem', position: index + 1, name: link.label, item: BASE + link.href,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  if (c.updated) {
    graph.push({
      '@type': 'WebPage',
      name: c.h1,
      url: `${BASE}${c.path}`,
      inLanguage: 'pl-PL',
      dateModified: c.updated,
    });
  }

  if (c.serviceName) {
    graph.push({
      '@type': 'Service',
      name: c.serviceName,
      description: c.serviceDescription ?? c.lead,
      provider: { '@type': 'Organization', name: 'Infinity Tech', url: BASE },
      areaServed: 'PL',
      url: `${BASE}${c.path}`,
      ...(c.offers && {
        offers: c.offers.map((o) => ({
          '@type': 'Offer',
          name: o.name,
          priceCurrency: 'PLN',
          priceSpecification: {
            '@type': o.unitText ? 'UnitPriceSpecification' : 'PriceSpecification',
            priceCurrency: 'PLN',
            minPrice: o.minPrice,
            ...(o.maxPrice !== undefined && { maxPrice: o.maxPrice }),
            ...(o.unitText && { unitText: o.unitText }),
            valueAddedTaxIncluded: false,
          },
        })),
      }),
    });
  }

  if (c.howTo) {
    graph.push({
      '@type': 'HowTo',
      name: c.howTo.title,
      step: c.howTo.steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function PricingTable({ pricing }: { pricing: NonNullable<SeoLandingContent['pricing']> }) {
  return (
    <Sekcja tytul={pricing.title} opis={pricing.note}>
      <table className={style.cennik}>
        <thead>
          <tr>
            <th scope="col">Zakres</th>
            <th scope="col">Cena</th>
            <th scope="col">Co obejmuje</th>
          </tr>
        </thead>
        <tbody>
          {pricing.rows.map((r) => (
            <tr key={r.name}>
              <td className={style.cennikNazwa}>{r.name}</td>
              <td className={style.cennikCena}>{r.price}</td>
              <td className={style.cennikOpis}>{r.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {pricing.link && (
        <Link href={pricing.link.href} className={style.linkAkcent}>
          {pricing.link.label}
        </Link>
      )}
    </Sekcja>
  );
}

export default function SeoLanding({ content, consultationPilot }: {
  content: SeoLandingContent;
  consultationPilot?: ConsultationTopic;
}) {
  const c = content;
  const sciezka = breadcrumbs(c).slice(1, -1);
  return (
    <Podstrona sciezka={sciezka} tutaj={c.breadcrumbLabel} dane={buildJsonLd(c)}>
      {/* H1 + lead (definicja pod snippet) */}
      <NaglowekStrony
        nad={c.updated && <>Aktualizacja <time dateTime={c.updated}>{new Date(`${c.updated}T00:00:00`).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}</time></>}
        tytul={c.h1}
        lead={<>{c.lead}{c.leadLink && <> <Link className={style.odnosnik} href={c.leadLink.href}>{c.leadLink.label}</Link></>}</>}
      >
        <Przycisk href="/#kontakt">Umów bezpłatną konsultację</Przycisk>
        <Przycisk href="/kalkulator" wariant="obrys">Oblicz ROI automatyzacji</Przycisk>
      </NaglowekStrony>

      {c.pricing && c.pricingFirst && <PricingTable pricing={c.pricing} />}
      {consultationPilot && (
        <Wiersz>
          <ConsultationPilot topic={consultationPilot} />
        </Wiersz>
      )}

      {c.sections.map((s) => (
        <Wiersz key={s.heading} tytul={s.heading}>
          {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
          {s.bullets && <ListaCech pozycje={s.bullets} />}
          {s.table && <Tabela {...s.table} />}
          {s.link && <p><Link className={style.odnosnik} href={s.link.href}>{s.link.label}</Link></p>}
        </Wiersz>
      ))}

      {c.howTo && (
        <Sekcja tytul={c.howTo.title}>
          <Kroki kroki={c.howTo.steps} />
        </Sekcja>
      )}

      {c.useCases && (
        <Sekcja tytul={c.useCases.title}>
          <Moduly pozycje={c.useCases.items} />
        </Sekcja>
      )}

      {c.pricing && !c.pricingFirst && <PricingTable pricing={c.pricing} />}

      {c.sources && <Zrodla zrodla={c.sources} />}
      <Faq pytania={c.faq} />
      <ZobaczTakze linki={c.related} />

      <PasKontaktu tytul={c.cta.heading} opis={c.cta.sub}>
        <Przycisk href="/#kontakt" wariant="ciemny">Porozmawiajmy o Twojej firmie</Przycisk>
      </PasKontaktu>
    </Podstrona>
  );
}
