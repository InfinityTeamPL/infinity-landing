import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Program dla PKS i przewoźników autobusowych',
  description:
    'Program dla przewoźników autobusowych: przychód z każdego kursu, koszt wozokilometra, pasażerowie według gmin. Zaczynamy od jednego raportu z systemu biletowego.',
  alternates: { canonical: '/branze/program-dla-przewoznikow-autobusowych' },
  openGraph: {
    url: '/branze/program-dla-przewoznikow-autobusowych',
    title: 'Program dla PKS i przewoźników autobusowych',
    description:
      'Które kursy zarabiają, a które dokładają. Analiza przychodów z raportu, który już macie, a do tego infolinia z rozkładem jazdy.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/branze/program-dla-przewoznikow-autobusowych',
  breadcrumbLabel: 'Program dla przewoźników autobusowych',
  h1: 'Program dla PKS i przewoźników autobusowych: które kursy zarabiają, a które dokładają',
  lead: 'Program dla przewoźników autobusowych czyta miesięczny raport z systemu biletowego i pokazuje przychód na kilometr, pasażerów i liczbę kursów dla każdej linii i każdego kursu. Zaznacza też miesiące, w których kurs odbiega od własnej normy. Naszej aplikacji używa PGZK-Jasiel, spółka komunalna z Jasła.',
  serviceName: 'Program do analizy przychodów z kursów dla przewoźników autobusowych',
  serviceDescription:
    'Aplikacja dla PKS i przewoźników autobusowych: przychody, pasażerowie i kilometry każdej linii i kursu na podstawie raportu z systemu biletowego, normy kursów, eksport do Excela. Opcjonalnie infolinia głosowa z rozkładem jazdy.',
  sections: [
    {
      heading: 'Średnia dla całej sieci ukrywa słaby kurs',
      paragraphs: [
        'System biletowy ma wszystkie dane. Kłopot w tym, że oddaje je w raporcie, z którego ciężko cokolwiek zobaczyć bez kilku godzin w Excelu. Zostaje więc jedna liczba dla całej firmy, a ona zwykle wygląda w porządku.',
        'Kurs o 14:20 może od wiosny przywozić o jedną czwartą mniej i na średniej tego nie widać. Dlatego program porównuje każdy kurs z nim samym: ile zwykle zarabia na kilometr, jaki miał najsłabszy miesiąc, jaki najlepszy. Jeśli wypada poza ten zakres, trafia na listę do sprawdzenia.',
        'Taki sygnał nie mówi, dlaczego coś spadło. Mogły się zacząć ferie, mogli zamknąć zakład przy trasie, ktoś mógł nie wydawać biletów. Program pokazuje, gdzie zajrzeć. Sprawdza już człowiek.',
      ],
    },
    {
      heading: 'Co program liczy na podstawie jednego raportu',
      paragraphs: [
        'Raz w miesiącu ktoś w biurze przeciąga do przeglądarki plik z systemu biletowego. Niczego się nie instaluje. Kursy same trafiają do swoich linii, a sumy są porównywane z raportem, więc od razu wiadomo, czy nic nie zginęło po drodze. Niepełny plik program odrzuca i pisze, czego w nim brakuje.',
      ],
      bullets: [
        'Przychód na kilometr z dopłatami, osobno dla każdej linii i każdego kursu, miesiąc po miesiącu.',
        'Pasażerowie, kilometry i liczba wykonanych kursów.',
        'Norma kursu: wartość typowa, najniższa i najwyższa, z zaznaczonymi miesiącami spoza zakresu.',
        'Pasażerowie z biletami imiennymi w podziale na gminy.',
        'Pulpit z tym, co zmieniło się od poprzedniego miesiąca, i eksport do Excela.',
      ],
    },
    {
      heading: 'Koszt wozokilometra, paliwo i GPS: to mamy na razie w demo',
      paragraphs: [
        'Wolimy to rozdzielić od razu. Analiza przychodów z kursów działa u klienta. Reszta to działające demo na wymyślonych danych, które pokazujemy na rozmowie. U przewoźnika trzeba je dopiero dopasować do jego systemów.',
      ],
      bullets: [
        'Rentowność: wpisujecie swój koszt wozokilometra i widać, ile każdy kurs zostawia albo dokłada w złotówkach.',
        'Paliwo: tankowanie większe niż bak, tankowanie bez przejechanych kilometrów, spalanie stale ponad normę.',
        'Kierowcy: czy ten sam kurs przywozi wyraźnie mniej, gdy jedzie konkretna osoba. Do tego potrzebna jest dzienna sprzedaż z numerem kierowcy.',
        'Mapa floty z historii GPS: puste kilometry, postoje z włączonym silnikiem, opóźnienia przechodzące na następny kurs.',
        'Symulator rozkładu: co się stanie z wynikiem, jeśli kurs zawiesić albo puścić mniejszym autobusem.',
        'Pytania zwykłym zdaniem, na przykład „która linia straciła najwięcej pasażerów w październiku”. Tu pracuje Claude, ale liczby bierze z obliczeń programu, a nie z głowy.',
      ],
    },
    {
      heading: 'Rozmowa z gminą o dopłatach',
      paragraphs: [
        'Gmina pyta, za co właściwie płaci. Przewoźnik wie, że linia jest potrzebna, tylko trudno to pokazać na jednej kartce. Zestawienie pasażerów według gmin razem z przychodem na kilometr dla konkretnej linii daje obu stronom te same liczby.',
        'Czego program nie robi: nie wypełnia wniosków do Funduszu rozwoju przewozów autobusowych i nie rozlicza dopłat za Was. Dostajecie dane, z których taki wniosek łatwiej przygotować. Zasady i terminy trzeba sprawdzić u wojewody, bo to on prowadzi nabory.',
      ],
    },
    {
      heading: 'Infolinia, która zna rozkład',
      paragraphs: [
        'Druga rzecz, o którą pytają przewoźnicy, to telefon. Pasażer dzwoni o 5:40, biuro otwiera się o 7:00. Agent głosowy odczytuje godzinę odjazdu z Waszego rozkładu, przyjmuje reklamację, a trudniejszą sprawę przekazuje dyspozytorowi.',
        'To osobna usługa i można ją wziąć bez analizy kursów, albo odwrotnie. Zakres, ograniczenia i nasze publiczne demo na rozkładzie regionalnego przewoźnika opisaliśmy na stronie o voicebocie dla transportu.',
      ],
    },
    {
      heading: 'Kiedy nie ma to sensu',
      paragraphs: [
        'Przy pięciu kursach dziennie właściciel zna wynik każdego z nich bez programu. Nie ma też o czym rozmawiać, jeśli system biletowy nie potrafi wyeksportować przychodów w podziale na kursy. Wtedy najpierw trzeba zapytać o taki raport dostawcę kas.',
        'No i nie zastąpimy systemu biletowego ani programu do układania rozkładów i grafików. Korzystamy z tego, co one zapisują.',
      ],
    },
  ],
  howTo: {
    title: 'Jak zaczynamy',
    steps: [
      { name: 'Rozmowa', text: 'Pół godziny o tym, jak dziś sprawdzacie wyniki kursów i co zajmuje najwięcej czasu.' },
      { name: 'Pokaz', text: 'Program na danych przykładowych, na udostępnionym ekranie albo u Was w biurze.' },
      { name: 'Jeden raport', text: 'Wysyłacie miesięczny raport z systemu biletowego. Sprawdzamy, czy program go przeczyta i czy sumy się zgadzają.' },
      { name: 'Oferta', text: 'Dopiero teraz cena, bo znamy liczbę linii, format pliku i zakres.' },
    ],
  },
  pricing: {
    title: 'Ile to kosztuje',
    note: 'Ceny netto. Pełny cennik abonamentów jest na stronie cennika.',
    link: { href: '/cennik', label: 'Zobacz cennik' },
    rows: [
      { name: 'Analiza przychodów z kursów', price: 'wycena po raporcie', description: 'Zależy od liczby linii, formatu raportu i modułów. Sprawdzenie jednego raportu nic nie kosztuje.' },
      { name: 'Infolinia z rozkładem jazdy', price: 'od 5 000 zł', description: 'Uruchomienie agenta głosowego, do tego miesięczne utrzymanie.' },
    ],
  },
  faq: [
    {
      question: 'Czy trzeba zmieniać system biletowy?',
      answer:
        'Nie. Program korzysta z raportu, który Wasz system już potrafi zapisać do pliku. Jeśli układ kolumn jest inny niż te, które znamy, dopasowujemy odczyt. Dlatego przed ofertą prosimy o jeden przykładowy raport.',
    },
    {
      question: 'Kto już korzysta z tego programu?',
      answer:
        'Analizy przychodów z kursów używa PGZK-Jasiel, spółka komunalna z Jasła. Wyników finansowych klienta nie publikujemy, a na pokazach używamy wyłącznie danych przykładowych.',
    },
    {
      question: 'Czy program wykryje nieuczciwego kierowcę?',
      answer:
        'Nie i nie powinien niczego takiego rozstrzygać. Pokaże, że kurs przynosi mniej niż zwykle, a po podłączeniu dziennej sprzedaży także to, czy dzieje się tak przy jednej osobie. To powód, żeby wysłać kontrolę, a nie dowód.',
    },
    {
      question: 'Gdzie są przechowywane dane?',
      answer:
        'Dane analizy kursów leżą na serwerze w Unii Europejskiej, a dostęp jest na hasło. Program trzyma dziesięć ostatnich wersji, więc omyłkowo wgrany plik da się cofnąć. Bilety imienne i dane kierowców to dane osobowe, dlatego przed ich wgraniem podpisujemy umowę powierzenia.',
    },
    {
      question: 'Czy to działa też dla komunikacji miejskiej?',
      answer:
        'Tak, o ile raport ma podział na linie i kursy. W mieście większą rolę grają bilety okresowe, których nie da się przypisać do jednego kursu, więc sam przychód na kilometr powie mniej. Wtedy ważniejsza staje się liczba pasażerów.',
    },
  ],
  cta: {
    heading: 'Zacznijmy od jednego raportu',
    sub: 'Pokażemy program na danych przykładowych, a potem sprawdzimy, czy przeczyta plik z Waszego systemu biletowego.',
  },
  related: [
    { label: 'Voicebot dla firm transportowych', href: '/branze/voicebot-dla-transportu' },
    { label: 'AI dla administracji', href: '/branze/ai-dla-administracji' },
    { label: 'Scenariusz rozmowy w firmie transportowej', href: '/akademia/scenariusz-transport' },
    { label: 'Realizacje', href: '/case-studies' },
    { label: 'Cennik', href: '/cennik' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
