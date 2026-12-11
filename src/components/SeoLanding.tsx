import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import Footer from '@/components/Footer';
import ConsultationPilot, { type ConsultationTopic } from '@/components/ConsultationPilot';

/* =========================================================
   SeoLanding — wspólny szablon landingów SEO (/uslugi/*, /cennik,
   /branze/*). Server component: metadane i treść w HTML
   od pierwszego bajtu, FAQ na <details> (indeksowalne bez JS),
   JSON-LD (Service + FAQPage + BreadcrumbList) generowany z treści.
   Style w 100% na tokenach motywu — działa w light i dark.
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
    <section className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ letterSpacing: '-0.012em' }}>
        {pricing.title}
      </h2>
      {pricing.note && <p className="text-white/60 mb-6">{pricing.note}</p>}
      {pricing.link && (
        <Link
          href={pricing.link.href}
          className="inline-block mb-6 underline underline-offset-4 hover:text-white"
          style={{ color: 'var(--accent-text)' }}
        >
          {pricing.link.label}
        </Link>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border-soft)' }}>
          <thead>
            <tr style={{ background: 'var(--surface-1)' }}>
              <th className="px-5 py-3.5 font-semibold">Zakres</th>
              <th className="px-5 py-3.5 font-semibold whitespace-nowrap">Cena</th>
              <th className="px-5 py-3.5 font-semibold">Co obejmuje</th>
            </tr>
          </thead>
          <tbody>
            {pricing.rows.map((r, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--border-soft)' }}>
                <td className="px-5 py-3.5 font-medium whitespace-nowrap">{r.name}</td>
                <td className="px-5 py-3.5 whitespace-nowrap" style={{ color: 'var(--accent-text)' }}>{r.price}</td>
                <td className="px-5 py-3.5 text-white/60 text-sm">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SeoLanding({ content, consultationPilot }: {
  content: SeoLandingContent;
  consultationPilot?: ConsultationTopic;
}) {
  const c = content;
  return (
    <div className="min-h-screen relative" style={{ background: 'var(--bg-page)', color: 'var(--fg)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(c)) }}
      />

      {/* Top bar */}
      <header className="max-w-4xl mx-auto px-6 pt-8 pb-2">
        <nav aria-label="Ścieżka nawigacji" className="flex flex-wrap items-center gap-x-2 text-sm text-white/70">
          {breadcrumbs(c).map(link => link.href === c.path ?
            <span key={link.href} aria-current="page">{link.label}</span> :
            <span key={link.href}><Link className="inline-block py-1 underline" href={link.href}>{link.label}</Link>
              <span className="ml-2" aria-hidden="true">/</span></span>)}
        </nav>
      </header>

      <main id="tresc" tabIndex={-1} className="max-w-4xl mx-auto px-6 pb-20">
        {/* H1 + lead (definicja pod snippet) */}
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mt-10 mb-6" style={{ letterSpacing: '-0.022em' }}>
          {c.h1}
        </h1>
        <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-3xl">
          {c.lead}{c.leadLink && <> <Link className="underline underline-offset-4" href={c.leadLink.href}>{c.leadLink.label}</Link></>}
        </p>

        {c.pricing && c.pricingFirst && <PricingTable pricing={c.pricing} />}
        {consultationPilot && <ConsultationPilot topic={consultationPilot} />}

        <div className="flex flex-wrap gap-4 mb-14">
          <Link
            href="/#kontakt"
            className="px-7 py-3.5 rounded-full font-semibold text-white bg-[#F37E1C] hover:bg-[#FD2601] transition-colors inline-flex items-center gap-2"
            style={{ color: '#fff' }}
          >
            Umów bezpłatną konsultację
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/kalkulator"
            className="px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 transition-colors"
            style={{ color: 'var(--accent-text)', border: '1px solid var(--border-soft)' }}
          >
            Oblicz ROI automatyzacji
          </Link>
        </div>

        {/* Sekcje treści */}
        {c.sections.map((s, i) => (
          <section key={i} className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ letterSpacing: '-0.012em' }}>
              {s.heading}
            </h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="text-white/70 leading-relaxed mb-4">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="space-y-2.5 mt-5">
                {s.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3 text-white/80">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-text)' }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* HowTo */}
        {c.howTo && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ letterSpacing: '-0.012em' }}>
              {c.howTo.title}
            </h2>
            <ol className="space-y-5">
              {c.howTo.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-sm"
                    style={{ background: '#F37E1C', color: '#140500' }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold mb-1">{s.name}</h3>
                    <p className="text-white/60 leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Zastosowania */}
        {c.useCases && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ letterSpacing: '-0.012em' }}>
              {c.useCases.title}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.useCases.items.map((u, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5"
                  style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-card, none)' }}
                >
                  <h3 className="font-semibold mb-1.5">{u.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{u.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cennik */}
        {c.pricing && !c.pricingFirst && <PricingTable pricing={c.pricing} />}

        {/* FAQ — <details>: pełna treść w HTML, zero JS */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ letterSpacing: '-0.012em' }}>
            Częste pytania
          </h2>
          <div className="space-y-3">
            {c.faq.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl overflow-hidden"
                style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)' }}
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-medium list-none [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <ChevronDown className="w-5 h-5 flex-shrink-0 transition-transform group-open:rotate-180" style={{ color: 'var(--accent-text)' }} />
                </summary>
                <p className="px-5 pb-5 text-white/70 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Powiązane strony — linkowanie wewnętrzne */}
        {c.related && c.related.length > 0 && (
          <section className="mb-14">
            <h2 className="text-xl font-bold mb-4">Zobacz także</h2>
            <div className="flex flex-wrap gap-3">
              {c.related.map((r, i) => (
                <Link
                  key={i}
                  href={r.href}
                  className="px-4 py-2 rounded-full text-sm transition-colors hover:text-white"
                  style={{ color: 'var(--accent-text)', border: '1px solid var(--border-soft)' }}
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section
          className="rounded-3xl p-8 md:p-12 text-center"
          style={{ background: 'var(--surface-1)', border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-card, none)' }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ letterSpacing: '-0.012em' }}>
            {c.cta.heading}
          </h2>
          <p className="text-white/60 mb-7 max-w-xl mx-auto">{c.cta.sub}</p>
          <Link
            href="/#kontakt"
            className="px-8 py-4 rounded-full font-semibold text-white bg-[#F37E1C] hover:bg-[#FD2601] transition-colors inline-flex items-center gap-2"
            style={{ color: '#fff' }}
          >
            Porozmawiajmy o Twojej firmie
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
