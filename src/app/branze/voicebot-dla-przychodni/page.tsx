import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Voicebot dla przychodni: telefony i zapisy całą dobę',
  description:
    'Oprogramowanie, które odbiera telefony w przychodni całą dobę. Zapis wizyt, system gabinetowy, centralna e-rejestracja i cena od 5 000 zł netto.',
  alternates: { canonical: '/branze/voicebot-dla-przychodni' },
  openGraph: {
    url: '/branze/voicebot-dla-przychodni',
    title: 'Voicebot dla przychodni: telefony i zapisy całą dobę',
    description:
      'Całodobowa rejestracja telefoniczna AI. Zobacz, jak działa zapis wizyty, co sprawdzić u dostawcy systemu gabinetowego i jak liczymy koszt rozmów.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/branze/voicebot-dla-przychodni',
  updated: '2026-12-29',
  breadcrumbLabel: 'Voicebot dla przychodni',
  h1: 'Voicebot dla przychodni: rejestracja telefoniczna całą dobę',
  lead: 'Voicebot dla przychodni to oprogramowanie, które odbiera telefony całą dobę, odpowiada na pytania pacjentów i umawia, przekłada lub odwołuje wizyty. Sam zapisze termin tylko wtedy, gdy pozwala na to system gabinetowy. W innym przypadku przyjmie prośbę, a rejestracja oddzwoni. Wdrożenie zaczyna się od 5 000 zł netto i trwa zwykle 2–4 tygodnie.',
  serviceName: 'Voicebot dla przychodni: rejestracja telefoniczna AI',
  serviceDescription:
    'Całodobowa obsługa telefonów w przychodni. Zakres umawiania, przekładania i odwoływania wizyt zależy od integracji z terminarzem placówki.',
  offers: [{ name: 'Wdrożenie: jeden numer i jeden proces', minPrice: 5000 }],
  sections: [
    {
      heading: 'Trzy poziomy, zależnie od systemu gabinetowego',
      paragraphs: [
        'Pytanie „czy bot umówi wizytę” ma trzy odpowiedzi. O tym, która jest Wasza, decyduje dostawca programu, w którym prowadzicie grafik.',
      ],
      table: {
        opis: 'Co zrobi agent przy różnym dostępie do grafiku',
        kolumny: ['Dostęp do grafiku', 'Co słyszy pacjent', 'Co robi rejestracja'],
        wiersze: [
          ['Odczyt i zapis', 'potwierdzony termin jeszcze w trakcie rozmowy', 'zagląda tylko do wyjątków'],
          ['Sam odczyt', 'wolne godziny i informację, że zapis potwierdzi człowiek', 'zatwierdza prośby'],
          ['Brak dostępu', 'odpowiedź na pytanie i obietnicę telefonu', 'oddzwania z listy, według pilności'],
        ],
        przypis: 'Trzeci wariant da się uruchomić bez zgody dostawcy systemu, więc często jest dobrym pilotażem.',
      },
    },
    {
      heading: 'Wizyty na NFZ i centralna e-rejestracja',
      paragraphs: [
        'O tym mało kto mówi przy sprzedaży voicebota. Od 1 lipca 2026 r. NFZ płaci za wizyty w kardiologii oraz w profilaktyce raka piersi i raka szyjki macicy tylko wtedy, gdy umówiono je w centralnej e-rejestracji. Od 1 lutego 2027 r. to samo obejmie kolejne zakresy, między innymi endokrynologię, nefrologię i choroby płuc.',
        'Jeśli więc bot wpisze taką wizytę wyłącznie do zwykłego kalendarza, pacjent będzie miał termin, a placówka kłopot z rozliczeniem. Przy tych poradniach zapis musi iść przez system gabinetowy podłączony do centralnej e-rejestracji. Gdy bot nie ma do niego zapisu, powinien przyjąć prośbę i oddać ją rejestracji. Wizyty prywatne pod tę zasadę nie podpadają.',
      ],
    },
    {
      heading: 'Co już robią nasi agenci',
      paragraphs: [
        'Agenci głosowi działają w naszych aplikacjach. W Zleć Mi To Ada zbiera w rozmowie zlecenie: czego dotyczy, gdzie, na kiedy, z jakim budżetem i jak się skontaktować. Używamy ich też do umawiania spotkań.',
        'W przychodni rozmowa o terminie przebiega podobnie, ale dochodzą rodzaj wizyty, reguły lekarza, dane o zdrowiu i zapis w systemie gabinetowym. Tego nie da się przenieść jeden do jednego, dlatego zaczynamy od pilotażu na zmyślonych wizytach.',
      ],
    },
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
        'Zdarza się, że gotowe połączenie z Waszym programem ma już ktoś inny. Talkie.ai i Healthicate wymieniają na stronach po kilka systemów medycznych. Jeśli Wasz jest na ich liście i potrzebujecie tylko zapisów, zacznijcie od pokazu u nich. My sprawdzamy dokumentację systemu przed wyceną i nie udajemy, że mamy integrację, której jeszcze nie ma.',
        'Przykładowo, wolne okno w grafiku może być przeznaczone tylko na wizytę kontrolną. Zanim agent zaproponuje godzinę nowemu pacjentowi, powinien znać typ wizyty i reguły zapisów obowiązujące u danego lekarza.',
      ],
      bullets: [
        'Czy API udostępnia wolne terminy z podziałem na lekarza, placówkę i rodzaj wizyty?',
        'Czy pozwala też zapisać, zmienić i odwołać wizytę? Jak potwierdza, że operacja się udała?',
        'Czy wizyta zapisana przez API trafia do centralnej e-rejestracji, jeśli dany zakres tego wymaga?',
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
  sources: [
    { label: 'Zleć Mi To: rozmowa z Adą', href: 'https://zlecmi.to' },
    { label: 'NFZ: obowiązki placówek w centralnej e-rejestracji', href: 'https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/centralna-e-rejestracja-cer-2026-wazne-terminy-i-obowiazki-dla-placowek-medycznych,8957.html' },
    { label: 'Ministerstwo Zdrowia: etapy centralnej e-rejestracji', href: 'https://www.gov.pl/web/zdrowie/centralna-e-rejestracja-cer.' },
    { label: 'Talkie.ai: integracje', href: 'https://talkie.ai/pl/integracje-z-systemem-his/' },
    { label: 'Healthicate: integracje z systemami medycznymi', href: 'https://www.healthicate.com/' },
  ],
  faq: [
    {
      question: 'Jakie oprogramowanie odbiera telefony w przychodni całą dobę?',
      answer:
        'Voicebot, nazywany też wirtualną rejestratorką. Odbiera połączenia przez przekierowanie z Waszego numeru, rozmawia po polsku i zapisuje sprawę. Są gotowe usługi w abonamencie i agenci budowani pod konkretną placówkę. Pierwsze pytanie do dostawcy brzmi: czy zapisze wizytę w naszym programie?',
    },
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
    { label: 'Porównanie dostawców voicebotów', href: '/blog/porownanie-voicebotow' },
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Bezpłatny kurs o voicebotach', href: '/akademia#podstawy' },
    { label: 'Scenariusz rozmowy w przychodni', href: '/akademia/scenariusz-przychodnia' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
