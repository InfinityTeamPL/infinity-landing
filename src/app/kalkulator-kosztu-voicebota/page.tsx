import type { Metadata } from 'next';
import Link from 'next/link';
import VoiceCost from './VoiceCost';
import { NaglowekStrony, Podstrona, Wiersz, style } from '@/components/wspolne';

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
  return (
    <Podstrona sciezka={[{ label: 'Cennik', href: '/cennik' }]}>
      <NaglowekStrony
        dlugi
        tytul={title}
        lead="Ile będzie kosztował miesiąc obsługi telefonów? Weź z centrali liczbę połączeń, które chcesz przekazać agentowi, i średni czas rozmowy. Wpisz łączną stawkę za minutę z oferty telefonii, przetwarzania mowy i modelu."
      />
      <VoiceCost />
      <Wiersz tytul="Jak odczytać wynik?">
        <p>Przy 300 połączeniach po dwie minuty potrzebujesz 600 minut miesięcznie. Każde dodatkowe 30 sekund na rozmowę zwiększa zużycie o 150 minut. Jeśli po pilocie masz już raport z centrali, podstaw rzeczywistą długość rozmów.</p>
        <p>Gdy operator sprzedaje minuty w pakiecie lub zaokrągla czas każdego połączenia, porównaj wynik z jego sposobem rozliczania. Kalkulator przyjmuje liniową stawkę za wykorzystaną minutę. Wszystkie kwoty są netto.</p>
        <div className={style.akcje}>
          <Link href="/blog/ile-kosztuje-voicebot" className={style.odnosnik}>Co wchodzi w cenę wdrożenia?</Link>
          <Link href="/uslugi/agent-glosowy-ai#ada" className={style.odnosnik}>Omów zakres z Adą</Link>
        </div>
      </Wiersz>
    </Podstrona>
  );
}
