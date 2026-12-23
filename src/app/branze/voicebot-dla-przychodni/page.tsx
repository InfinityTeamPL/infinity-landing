import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Voicebot dla przychodni — rejestracja telefoniczna AI',
  description:
    'Voicebot dla przychodni odbiera telefony 24/7. Sprawdź, jak połączyć go z terminarzem i co obejmuje wdrożenie od 5 000 zł netto.',
  alternates: { canonical: '/branze/voicebot-dla-przychodni' },
  openGraph: {
    url: '/branze/voicebot-dla-przychodni',
    title: 'Voicebot dla przychodni — rejestracja telefoniczna AI',
    description:
      'Całodobowa rejestracja telefoniczna AI. Zobacz, jak działa zapis wizyty, co sprawdzić u dostawcy systemu gabinetowego i jak liczymy koszt rozmów.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/branze/voicebot-dla-przychodni',
  breadcrumbLabel: 'Voicebot dla przychodni',
  h1: 'Voicebot dla przychodni — rejestracja telefoniczna 24/7',
  lead: 'Pacjent dzwoni w niedzielę wieczorem, żeby przełożyć poniedziałkową wizytę. Voicebot może odebrać telefon i sprawdzić wolne terminy. Jeśli system gabinetowy pozwala zapisać zmianę i ją potwierdzi, pacjent pozna nowy termin już podczas rozmowy. Przy ograniczonym dostępie do grafiku można przyjąć prośbę o kontakt z rejestracją.',
  serviceName: 'Voicebot dla przychodni: rejestracja telefoniczna AI',
  serviceDescription:
    'Całodobowa obsługa telefonów w przychodni. Zakres umawiania, przekładania i odwoływania wizyt zależy od integracji z terminarzem placówki.',
  sections: [
    {
      heading: 'Kiedy warto odciążyć rejestrację?',
      paragraphs: [
        'W poniedziałek rano do rejestracji dzwoni kilka osób naraz. Jedna chce odwołać wizytę, druga pyta o godziny przyjęć, trzecia potrzebuje rozmowy z pracownikiem. Każda zajmuje linię, a przed okienkiem czekają kolejni pacjenci.',
        'Zacznijcie od raportu z centrali. Ile połączeń pozostaje bez odpowiedzi w godzinach szczytu, a ile przypada po zamknięciu placówki? Sprawdźcie też, ile osób dzwoni ponownie w tej samej sprawie. Z tych liczb łatwiej wybrać porę pilotażu i pierwszy rodzaj rozmowy do obsługi.',
      ],
    },
    {
      heading: 'Co potrafi voicebot dla przychodni',
      paragraphs: [
        'Pacjent mówi własnymi słowami, czego potrzebuje. Agent dopytuje o szczegóły. Przed startem wybieramy z rejestracją sprawy, które może załatwić sam, oraz te, które powinny od razu trafić do pracownika.',
      ],
      bullets: [
        'Przy dostępie do aktualnego grafiku proponuje wolne terminy u wybranego lekarza lub w poradni.',
        'Jeśli placówka zezwala na zapisy przez telefon i system obsługuje zmiany, może umówić, przełożyć lub odwołać wizytę także po godzinach.',
        'Może przypominać o wizytach telefonicznie lub SMS-em.',
        'Odpowiada na częste pytania: godziny przyjęć, adres i dojazd, przygotowanie do badań, zasady wystawiania recept i skierowań.',
        'Liczbę rozmów, które agent może prowadzić jednocześnie, dobieramy do ruchu w godzinach szczytu.',
        'Przekazuje rozmowę do rejestracji, gdy sprawa wykracza poza jego kompetencje albo pacjent poprosi o człowieka.',
      ],
    },
    {
      heading: 'Jak połączyć voicebota z systemem gabinetowym?',
      paragraphs: [
        'Poproście dostawcę systemu o dokumentację API, czyli interfejsu do wymiany danych. Na konsultacji przyda się nazwa i wersja programu oraz opis jednej typowej wizyty. Na tym etapie wystarczy fikcyjny przykład bez danych pacjentów.',
        'Przykładowo, wolne okno w grafiku może być przeznaczone tylko na wizytę kontrolną. Zanim agent zaproponuje godzinę nowemu pacjentowi, powinien znać typ wizyty i reguły zapisów obowiązujące u danego lekarza.',
      ],
      bullets: [
        'Czy API udostępnia wolne terminy z podziałem na lekarza, placówkę i rodzaj wizyty?',
        'Czy pozwala też zapisać, zmienić i odwołać wizytę? Jak potwierdza, że operacja się udała?',
        'Co zwraca system, gdy w tej samej chwili termin zajmie rejestracja? Czy da się to sprawdzić na koncie testowym?',
      ],
    },
    {
      heading: 'Co ustalić w sprawie danych pacjentów i RODO?',
      paragraphs: [
        'Przed uruchomieniem ustalamy z placówką, jakie dane są potrzebne do każdej czynności i jak zweryfikować rozmówcę przed zmianą terminu. Przy pytaniu o godziny otwarcia wystarczy odpowiedź z informacji udostępnionych przez przychodnię.',
        'W umowie powierzenia opisujemy zakres, cel i czas przetwarzania danych. Uzgadniamy też, czy rozmowy będą nagrywane, kto może odsłuchać nagrania i kiedy mają być usuwane.',
      ],
    },
  ],
  howTo: {
    title: 'Jak wdrażamy voicebota w przychodni',
    steps: [
      {
        name: 'Bezpłatna konsultacja i analiza ruchu telefonicznego',
        text: 'Rozmawiamy o tym, ile połączeń przychodzi, kiedy są szczyty, jakie sprawy pacjenci załatwiają telefonicznie i gdzie rejestracja traci najwięcej czasu. Na tej podstawie określamy zakres wdrożenia i przedstawiamy wycenę.',
      },
      {
        name: 'Projekt scenariuszy rozmów',
        text: 'Wspólnie z personelem rejestracji projektujemy przebieg rozmów: umawianie, odwoływanie, najczęstsze pytania pacjentów oraz zasady przekazywania rozmowy do człowieka. Dobieramy głos i ton dopasowany do placówki.',
      },
      {
        name: 'Integracja z terminarzem i telefonią',
        text: 'Po sprawdzeniu dostępnych funkcji uzgadniamy z placówką zakres integracji z grafikiem i telefonią. Ustalamy też zasady przetwarzania danych i okres przechowywania ewentualnych nagrań.',
      },
      {
        name: 'Testy pilotażowe',
        text: 'Uruchamiamy bota na części ruchu, np. tylko po godzinach pracy rejestracji. Zwykle właśnie wtedy wychodzą pytania, których nikt nie przewidział przy stole. Analizujemy rzeczywiste rozmowy, poprawiamy scenariusze i dopiero potem rozszerzamy działanie na cały ruch telefoniczny.',
      },
      {
        name: 'Uruchomienie i stała opieka',
        text: 'Po starcie monitorujemy jakość rozmów, aktualizujemy odpowiedzi (np. zmiany godzin przyjęć czy zastępstwa lekarzy) i rozwijamy scenariusze w ramach miesięcznego pakietu utrzymania.',
      },
    ],
  },
  useCases: {
    title: 'Dla jakich placówek sprawdza się rejestracja telefoniczna AI',
    items: [
      {
        title: 'Przychodnia POZ',
        description:
          'Największy wolumen połączeń i poranne szczyty. Voicebot umawia wizyty i teleporady, informuje o zasadach recept i skierowań, odciąża rejestrację w godzinach największego ruchu.',
      },
      {
        title: 'Stomatologia',
        description:
          'Pacjenci często dzwonią z bólem po godzinach. Bot całodobowo zbiera zgłoszenia, proponuje najbliższe wolne terminy i przypomina o wizytach, ograniczając puste okienka w grafiku.',
      },
      {
        title: 'Medycyna estetyczna',
        description:
          'Klientki i klienci pytają o zabiegi, przygotowanie i ceny. Voicebot odpowiada na pytania o ofertę, umawia konsultacje i dyskretnie obsługuje odwołania oraz zmiany terminów.',
      },
      {
        title: 'Gabinet weterynaryjny',
        description:
          'Właściciele zwierząt dzwonią o różnych porach, także w nagłych sytuacjach. Bot umawia wizyty i szczepienia, a pilne przypadki od razu przekazuje pod wskazany numer dyżurny.',
      },
      {
        title: 'Fizjoterapia i rehabilitacja',
        description:
          'Przy serii zabiegów pacjent może chcieć przełożyć tylko jedną wizytę. Jeśli system pozwala zmienić pojedynczy termin, agent może obsłużyć tę prośbę. W innym przypadku przekazuje ją rejestracji.',
      },
    ],
  },
  pricing: {
    title: 'Ile kosztuje voicebot dla przychodni',
    note: 'Ceny netto. Poza utrzymaniem uwzględnijcie opłaty za telefonię i minuty rozmów. Jeśli planujecie pilotaż po zamknięciu placówki, do obliczeń weźcie tylko połączenia z tych godzin.',
    link: { label: 'Policz koszt rozmów po godzinach rejestracji', href: '/kalkulator-kosztu-voicebota' },
    rows: [
      {
        name: 'Wdrożenie',
        price: 'od 5 000 zł',
        description:
          'Jeden numer i jeden proces, np. przyjmowanie próśb o oddzwonienie. Integrację z systemem gabinetowym wyceniamy po sprawdzeniu dostępnych funkcji.',
      },
      {
        name: 'Utrzymanie Starter',
        price: '249 zł/mies.',
        description: 'Monitoring działania, drobne poprawki scenariuszy, wsparcie mailowe.',
      },
      {
        name: 'Utrzymanie Standard',
        price: '499 zł/mies.',
        description: 'Rozwój scenariuszy, aktualizacje odpowiedzi, priorytetowe wsparcie.',
      },
      {
        name: 'Utrzymanie Premium',
        price: '799 zł/mies.',
        description: 'Pełna opieka: rozbudowa funkcji, raporty z rozmów, najszybszy czas reakcji.',
      },
    ],
  },
  faq: [
    {
      question: 'Ile kosztuje voicebot dla przychodni?',
      answer:
        'Małe wdrożenie na jednym numerze kosztuje od 5 000 zł netto. Zapis wizyt w systemie gabinetowym wymaga sprawdzenia uprawnień i indywidualnej wyceny. Po uruchomieniu doliczcie do utrzymania w wysokości 249, 499 lub 799 zł netto miesięcznie koszt telefonii i minut rozmów.',
    },
    {
      question: 'Gdzie będą przetwarzane dane pacjentów?',
      answer:
        'To zależy od konfiguracji telefonii, rozpoznawania mowy i systemu gabinetowego. Przed wyborem rozwiązania warto sprawdzić dla każdej z tych usług, kto ma dostęp do danych, gdzie są przetwarzane i jak długo pozostają w systemie.',
    },
    {
      question: 'Czy voicebot zintegruje się z naszym systemem gabinetowym?',
      answer:
        'Sprawdzimy to na podstawie dokumentacji dostawcy. Jeśli dostępny jest tylko odczyt, agent może podać wolne godziny, a zapis potwierdza rejestracja. Gdy system nie udostępnia API, możemy sprawdzić możliwość synchronizacji z innym kalendarzem.',
    },
    {
      question: 'Co się stanie, jeśli w trakcie rozmowy przestanie działać terminarz?',
      answer:
        'Warto ustalić to przed startem i przetestować na fikcyjnej wizycie. Bez potwierdzenia z systemu agent nie powinien ogłaszać, że termin się zmienił. Uzgadniamy, kiedy przekazać rozmowę rejestracji. Jeśli pacjent dzwoni po zamknięciu placówki, trzeba też ustalić, kto sprawdzi zapis i kiedy oddzwoni.',
    },
    {
      question: 'Co jeśli pacjent chce rozmawiać z człowiekiem?',
      answer:
        'W godzinach pracy agent może przekazać rozmowę rejestracji. Po zamknięciu placówki może przyjąć prośbę o oddzwonienie zgodnie z ustaleniami zespołu.',
    },
    {
      question: 'Ile trwa wdrożenie voicebota w przychodni?',
      answer:
        'Przy jednym numerze i jednym prostym scenariuszu zwykle są to 2–4 tygodnie od akceptacji wyceny. Przy kilku lokalizacjach lub rozbudowanej integracji z systemem gabinetowym planujemy 1–3 miesiące. Termin zależy m.in. od dostępu do dokumentacji i środowiska testowego dostawcy.',
    },
    {
      question: 'Czy pacjenci zorientują się, że rozmawiają z AI?',
      answer:
        'Na początku rozmowy agent przedstawia się jako asystent automatyczny. Rozmowa odbywa się po polsku, bez konieczności wybierania kolejnych cyfr na klawiaturze.',
    },
  ],
  cta: {
    heading: 'Sprawdź, ile połączeń traci Twoja rejestracja',
    sub: 'Podaj nazwę systemu gabinetowego i przybliżoną liczbę połączeń po godzinach. Na bezpłatnej konsultacji omówimy, które sprawy pacjent załatwi przez telefon. Wystarczą dane zbiorcze.',
  },
  related: [
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Bezpłatny kurs o voicebotach', href: '/akademia#podstawy' },
    { label: 'Scenariusz rozmowy w przychodni', href: '/akademia/scenariusz-przychodnia' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
