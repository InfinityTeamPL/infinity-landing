import type { Metadata } from 'next';
import Link from 'next/link';
import VoiceCost from './VoiceCost';
import Footer from '@/components/Footer';

const title = 'Kalkulator kosztu voicebota AI za miesiąc';
const description = 'Policz minuty rozmów i miesięczny koszt voicebota na własnych stawkach. Osobno zobaczysz koszt pierwszego miesiąca z wdrożeniem.';
const path = '/kalkulator-kosztu-voicebota';
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title, description, type: 'website', url: path,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Infinity Tech' }],
  },
};

export default function Page() {
  return <><main id="tresc" className="mx-auto max-w-3xl px-6 py-10" style={{ color: 'var(--fg)' }}>
    <nav aria-label="Ścieżka nawigacji" className="mb-9 text-sm"><Link className="underline" href="/">Strona główna</Link> / <Link className="underline" href="/cennik">Cennik</Link></nav>
    <h1 className="mb-4 text-4xl font-bold">{title}</h1>
    <p className="mb-8">Ile będzie kosztował miesiąc obsługi telefonów? Weź z centrali liczbę połączeń, które chcesz przekazać agentowi, i średni czas rozmowy. Wpisz łączną stawkę za minutę z oferty telefonii, przetwarzania mowy i modelu.</p>
    <VoiceCost />
    <h2 className="mb-3 mt-10 text-2xl">Jak odczytać wynik?</h2>
    <p>Przy 300 połączeniach po dwie minuty potrzebujesz 600 minut miesięcznie. Każde dodatkowe 30 sekund na rozmowę zwiększa zużycie o 150 minut. Jeśli po pilocie masz już raport z centrali, podstaw rzeczywistą długość rozmów.</p>
    <p className="my-4">Gdy operator sprzedaje minuty w pakiecie lub zaokrągla czas każdego połączenia, porównaj wynik z jego sposobem rozliczania. Kalkulator przyjmuje liniową stawkę za wykorzystaną minutę. Wszystkie kwoty są netto.</p>
    <div className="my-8 flex flex-wrap gap-5 underline"><Link href="/blog/ile-kosztuje-voicebot">Co wchodzi w cenę wdrożenia?</Link><Link href="/uslugi/agent-glosowy-ai#ada">Omów zakres z Adą</Link></div>
  </main><Footer /></>;
}
