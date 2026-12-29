import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Voicebot dla wodociągów i gmin: odczyty i awarie',
  description:
    'Voicebot dla wodociągów przyjmuje odczyty liczników, zgłoszenia usterek i pytania o odbiór odpadów. Zakres, przykład rozmowy i cena od 5 000 zł netto.',
  alternates: { canonical: '/branze/voicebot-dla-wodociagow' },
  openGraph: {
    url: '/branze/voicebot-dla-wodociagow',
    title: 'Voicebot dla wodociągów i gmin: odczyty, awarie, odpady',
    description:
      'Jak wygląda telefoniczne przyjęcie odczytu, co zrobić ze zgłoszeniem awarii i kiedy wystarczy prostsze narzędzie.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/branze/voicebot-dla-wodociagow',
  updated: '2026-12-29',
  breadcrumbLabel: 'Voicebot dla wodociągów i gmin',
  h1: 'Voicebot dla wodociągów i gmin',
  lead: 'Voicebot dla wodociągów odbiera telefon całą dobę, przyjmuje odczyt licznika, zapisuje zgłoszenie usterki z adresem i odpowiada, kiedy odbierane są odpady. Pilne awarie przekazuje dyżurnemu. Zbudujemy takiego agenta od 5 000 zł netto za jeden numer i jedną sprawę, zwykle w 2–4 tygodnie.',
  serviceName: 'Voicebot dla wodociągów i gmin',
  serviceDescription:
    'Agent głosowy dla przedsiębiorstw wodociągowych, spółek komunalnych i gmin: przyjmowanie odczytów liczników, zgłoszeń usterek i pytań o odbiór odpadów, z przekazaniem pilnych spraw dyżurnemu.',
  offers: [{ name: 'Wdrożenie: jeden numer i jedna sprawa', minPrice: 5000 }],
  sections: [
    {
      heading: 'Co mieszkaniec załatwi przez telefon',
      paragraphs: [
        'Najlepiej zacząć od jednej sprawy, takiej, którą da się sprawdzić i zapisać według stałej reguły. Odczyt licznika pasuje do tego idealnie. Awaria już mniej, bo tam pomyłka kosztuje.',
      ],
      table: {
        opis: 'Sprawy, które może przyjąć agent głosowy',
        kolumny: ['Sprawa', 'O co pyta agent', 'Co dzieje się dalej', 'Kiedy oddaje rozmowę'],
        wiersze: [
          ['Odczyt licznika', 'kod klienta lub adres, stan, data', 'zapis do systemu albo do pliku dla działu rozliczeń', 'stan niższy niż poprzedni, brak kodu, dwa liczniki'],
          ['Usterka sieci', 'ulica i numer, co się dzieje, telefon', 'zgłoszenie w systemie lub SMS do dyżurnego', 'zagrożenie, zalanie, brak wody w szpitalu lub szkole'],
          ['Brak wody', 'adres', 'komunikat o znanej awarii i planowanym czasie naprawy', 'adresu nie ma w żadnym komunikacie'],
          ['Odbiór odpadów', 'miejscowość, ulica, rodzaj odpadów', 'najbliższy termin z harmonogramu', 'reklamacja albo zmiana deklaracji'],
        ],
      },
    },
    {
      heading: 'Jak wygląda przyjęcie odczytu',
      paragraphs: [
        'Wodociągi Krakowa w formularzu proszą o kod klienta, punkt odczytowy, stan i datę. Aquanet w Poznaniu przypomina, żeby podawać same pełne metry sześcienne. Rozmowa z agentem musi zmieścić to samo, tylko na głos.',
        'Przykład, dane zmyślone. „Dzień dobry, tu automatyczny asystent wodociągów. Rozmowa jest nagrywana. W jakiej sprawie Pan dzwoni?” „Chcę podać licznik”. „Proszę o kod klienta z faktury, znajdzie go Pan na pierwszej stronie”. „Jeden zero cztery pięć osiem dwa”. „Sto cztery, pięćset osiemdziesiąt dwa. Zgadza się? Proszę teraz podać czarne cyfry z licznika”. „Czterysta osiemnaście”. „Zapisuję 418 metrów sześciennych, stan na dziś. Dziękuję”.',
        'Cała robota siedzi w tym, czego tu nie widać. Agent porównuje stan z poprzednim. Jeśli nowy jest niższy albo kilka razy wyższy niż zwykle, prosi o powtórzenie, a potem oznacza odczyt do sprawdzenia. Nie poprawia go sam.',
      ],
    },
    {
      heading: 'Zgłoszenia awarii: ostrożnie z 994',
      paragraphs: [
        'Nie radzimy stawiać automatu na numerze alarmowym od pierwszego dnia. Lepiej zacząć od zwykłej infolinii i spraw, które mogą poczekać do rana, a pogotowie zostawić ludziom.',
        'Agent przydaje się wtedy, gdy pęknie duża rura i w kilka minut dzwoni pół osiedla. Dyżurny nie odbierze wszystkich. Automat może powiedzieć dzwoniącym z tej okolicy, że awaria jest znana, i podać godzinę, którą wpisał dyspozytor. Komunikat musi jednak ktoś wpisać. Bez tego agent wie tyle, co dzwoniący.',
      ],
      bullets: [
        'Adres agent powtarza w całości i porównuje z listą ulic na Waszym terenie. Nazwy ulic to najczęstsze miejsce pomyłek.',
        'Jedno słowo o zalaniu, porażeniu prądem albo zagrożeniu ludzi kończy rozmowę z automatem i łączy z dyżurnym.',
        'Jeśli dyżurny nie odbiera, zgłoszenie idzie SMS-em i próba połączenia się powtarza. Kolejność osób ustalacie Wy.',
      ],
    },
    {
      heading: 'Gdzie nasz agent już przyjmuje zgłoszenia',
      paragraphs: [
        'W naszym serwisie Zleć Mi To można porozmawiać z Adą zamiast wypełniać formularz. Ada pyta, co trzeba zrobić, gdzie i na kiedy, dopytuje o budżet i kontakt, a potem przekazuje zgłoszenie pasującym firmom. Agentów głosowych używamy też do umawiania spotkań.',
        'Zgłoszenie usterki układa się podobnie: co się stało, pod jakim adresem, jak oddzwonić. Inne są zasady pilności i to one wymagają najwięcej pracy z Wami. W wodociągach takiego wdrożenia jeszcze nie pokazujemy.',
      ],
    },
    {
      heading: 'Z czym łączymy agenta',
      paragraphs: [
        'Zależy to od Waszego programu do rozliczeń i od tego, czy dostawca udostępnia API, czyli sposób wymiany danych między programami. Sprawdzamy to przed wyceną, bo bywa największą częścią kosztu.',
        'Gdy API nie ma, zostaje plik. Agent zbiera odczyty z całego dnia do arkusza, a rozliczenia importują go rano. Mniej efektowne, ale na pilotaż zwykle wystarcza. Harmonogram odpadów też może na początku być zwykłym arkuszem z ulicami i datami.',
      ],
    },
    {
      heading: 'Kiedy nas nie potrzebujecie',
      paragraphs: [
        'Jeśli chodzi wyłącznie o odczyty, a mieszkaniec może wpisać dane po kolei za komunikatami, są gotowe usługi. Stream Telecom sprzedaje przyjmowanie odczytów w abonamencie, na stronie podaje 293,33 zł miesięcznie. Jeżeli montujecie wodomierze ze zdalnym odczytem, telefonów w tej sprawie i tak będzie coraz mniej.',
        'Agent, który rozmawia normalnym zdaniem, ma sens, gdy na jednym numerze mieszają się różne sprawy: odczyt, usterka, faktura, śmieci. Wtedy menu z cyframi robi się długie i ludzie wciskają zero.',
      ],
    },
    {
      heading: 'Dane mieszkańców i zamówienie',
      paragraphs: [
        'Podpisujemy umowę powierzenia danych i razem ustalamy, co agent zapisuje i kiedy nagrania są kasowane. Do odczytu nie potrzebuje numeru PESEL, więc o niego nie pyta. Na początku mówi, że jest automatem.',
        'Od 2026 roku ustawa Prawo zamówień publicznych obejmuje zamówienia od 170 tys. zł, wcześniej od 130 tys. Mały pilotaż zwykle jest dużo poniżej, ale obowiązuje Was wtedy wewnętrzny regulamin. Spółki wodociągowe mogą podlegać innym progom, dlatego tryb potwierdza Wasz dział zamówień.',
      ],
    },
  ],
  howTo: {
    title: 'Od czego zacząć',
    steps: [
      { name: 'Tydzień liczenia', text: 'Zapiszcie, ile telefonów dotyczy odczytów, usterek, faktur i odpadów. Wystarczą kreski na kartce, ważne są też godziny.' },
      { name: 'Jedna sprawa', text: 'Wybieramy tę, która zabiera najwięcej czasu i ma prostą regułę. Zwykle są to odczyty.' },
      { name: 'Próba na zmyślonych danych', text: 'Dzwonicie do agenta sami, podajecie błędne stany i trudne nazwy ulic. Poprawiamy to, na czym się wyłoży.' },
      { name: 'Pilotaż po godzinach', text: 'Przez kilka tygodni agent odbiera tylko wtedy, gdy biuro jest zamknięte. Codziennie ktoś od Was przegląda zapisy.' },
      { name: 'Decyzja', text: 'Patrzymy, ile spraw agent zamknął bez pomocy i ile trzeba było poprawić. Dopiero potem dochodzą kolejne tematy.' },
    ],
  },
  pricing: {
    title: 'Ile to kosztuje',
    note: 'Ceny netto. Minuty rozmów i numer telefonu opłacacie osobno, u operatora.',
    link: { label: 'Policz miesięczny koszt rozmów', href: '/kalkulator-kosztu-voicebota' },
    rows: [
      { name: 'Pilotaż', price: 'od 5 000 zł', description: 'Jeden numer i jedna sprawa, na przykład odczyty zapisywane do arkusza.' },
      { name: 'Połączenie z programem do rozliczeń', price: 'wycena', description: 'Po sprawdzeniu dokumentacji dostawcy. Bez niej każda kwota byłaby zgadywaniem.' },
      { name: 'Utrzymanie', price: '249–799 zł/mies.', description: 'Monitoring, poprawki rozmów i aktualizacje. Zakres zależy od pakietu.' },
    ],
  },
  sources: [
    { label: 'Zleć Mi To: rozmowa z Adą', href: 'https://zlecmi.to' },
    { label: 'Wodociągi Miasta Krakowa: przekazanie odczytu wodomierza', href: 'https://wodociagi.krakow.pl/pl/strefa-klienta/odczyt-wodomierza' },
    { label: 'Aquanet: odczyty wodomierzy', href: 'https://www.aquanet.pl/dla-klienta/zalatw-sprawe/wodomierze/' },
    { label: 'Stream Telecom: automatyczne przyjmowanie odczytów', href: 'https://streamtelecom.pl/pl/automatyczne-przyjmowanie-odczytow-licznikow/' },
    { label: 'Ministerstwo Rozwoju i Technologii: próg 170 tys. zł w zamówieniach publicznych', href: 'https://www.gov.pl/web/rozwoj-technologia/wazne-zmiany-w-przepisach-dotyczacych-zamowien-publicznych--wiecej-wsparcia-i-mniej-biurokracji-dla-polskich-firm' },
  ],
  faq: [
    {
      question: 'Komu zlecić voicebota przyjmującego odczyty liczników?',
      answer:
        'Do samych odczytów wystarczy gotowa usługa w abonamencie. Firmy, która buduje agenta pod Was, szukajcie wtedy, gdy na tym samym numerze mają być też usterki, faktury i odpady albo gdy odczyt ma trafiać prosto do programu do rozliczeń. Przed wyborem poproście o próbę na zmyślonych danych z Waszymi nazwami ulic.',
    },
    {
      question: 'Czy voicebot może przyjmować zgłoszenia usterek sieci wodociągowej?',
      answer:
        'Tak. Pyta o adres, opis i telefon, zapisuje zgłoszenie i powiadamia dyżurnego. Sprawy pilne powinien łączyć z człowiekiem od razu. Numeru alarmowego nie radzimy oddawać automatowi na początku.',
    },
    {
      question: 'Czy agent powie mieszkańcowi, kiedy odbierają odpady?',
      answer:
        'Tak, jeśli ma aktualny harmonogram z podziałem na ulice. Mieszkaniec podaje adres i rodzaj odpadów, a agent odczytuje najbliższy termin. Ktoś w gminie musi jednak wpisywać zmiany, na przykład przesunięcia po świętach.',
    },
    {
      question: 'Co, jeśli starsza osoba nie poradzi sobie z automatem?',
      answer:
        'Mówi „chcę rozmawiać z człowiekiem” i zostaje połączona, a po godzinach agent zapisuje prośbę o telefon. Po dwóch nieudanych próbach agent sam proponuje to wyjście, zamiast pytać trzeci raz.',
    },
    {
      question: 'Czy można posłuchać takiego agenta?',
      answer:
        'Tak. Na zlecmi.to rozmawiasz z Adą, która działa w naszym serwisie i przyjmuje prawdziwe zlecenia. Na asystenciglosowi.xyz jest demo z pięcioma asystentami, w tym Kubą od spraw urzędowych. Agenta z Waszymi ulicami i sprawami przygotowujemy w ramach pilotażu.',
    },
  ],
  cta: {
    heading: 'Sprawdźmy to na jednej sprawie',
    sub: 'Napisz, ile telefonów miesięcznie dotyczy odczytów i jakiego programu do rozliczeń używacie. Powiemy, czy lepszy będzie agent, czy zwykła usługa w abonamencie.',
  },
  related: [
    { label: 'AI w administracji publicznej', href: '/branze/ai-dla-administracji' },
    { label: 'Scenariusz rozmowy w urzędzie', href: '/akademia/scenariusz-administracja' },
    { label: 'Porównanie dostawców voicebotów', href: '/blog/porownanie-voicebotow' },
    { label: 'Ile kosztuje voicebot', href: '/blog/ile-kosztuje-voicebot' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
