import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Voicebot dla hotelu — recepcja czynna całą dobę',
  description:
    'Voicebot dla hotelu i pensjonatu odbiera telefony po godzinach. Sprawdź, kiedy może potwierdzić rezerwację w PMS i jak policzyć koszt rozmów w sezonie.',
  alternates: { canonical: '/branze/voicebot-dla-hotelu' },
  openGraph: {
    url: '/branze/voicebot-dla-hotelu',
    title: 'Voicebot dla hotelu — recepcja czynna całą dobę',
    description:
      'Telefoniczna obsługa gości przez całą dobę. Zobacz, jak działa rezerwacja przy integracji z systemem hotelowym i kiedy potrzebne jest potwierdzenie recepcji.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/branze/voicebot-dla-hotelu',
  breadcrumbLabel: 'Voicebot dla hotelu',
  h1: 'Voicebot dla hotelu — recepcja, która odbiera telefon o każdej porze',
  lead: 'Voicebot dla hotelu odbiera telefon po zamknięciu recepcji. Odpowiada na pytania o parking, śniadanie czy pobyt z psem. Może też zebrać prośbę o rezerwację pokoju. To, czy gość od razu usłyszy potwierdzenie, zależy od połączenia z systemem rezerwacji.',
  serviceName: 'Voicebot dla hotelu: rezerwacja pokoju i informacje dla gości przez telefon',
  serviceDescription:
    'Agent głosowy dla hoteli, pensjonatów i agroturystyki obsługuje pytania gości po godzinach pracy recepcji. Zakres sprawdzania dostępności i zapisywania rezerwacji zależy od integracji z systemem obiektu.',
  sections: [
    {
      heading: 'Telefon dzwoni, gdy na recepcji jest jedna osoba i trzech gości przy ladzie',
      paragraphs: [
        'Piętnasta, szczyt zameldowań. Przy ladzie stoi rodzina z walizkami, para czeka na klucz, a telefon dzwoni trzeci raz w ciągu dziesięciu minut. Ktoś pyta o wolny pokój na weekend, a ktoś inny dzwoni tylko po to, żeby potwierdzić już opłaconą rezerwację.',
        'W małym obiekcie recepcja to zwykle jedna osoba na zmianę. W nocy, po jedenastej, bywa, że nie ma nikogo poza gospodarzem, który śpi piętro wyżej. Telefon w takich godzinach albo dzwoni bez odbioru, albo budzi kogoś, kto rano ma znowu stanąć za ladą.',
        'Nieodebrane połączenie w hotelarstwie kosztuje więcej, niż się wydaje. Gość szukający noclegu na już rzadko oddzwania pod ten sam numer. Sprawdza kolejny obiekt w wyszukiwarce i tam dostaje odpowiedź od razu.',
        'Voicebot może odebrać kilka połączeń naraz, a recepcjonista w tym czasie dokończy meldowanie rodziny.',
        'Nie mamy jeszcze publicznego wdrożenia w hotelarstwie. W naszym demie możesz posłuchać pięciu asystentów z innych branż i sprawdzić, jak prowadzą rozmowę po polsku.',
      ],
    },
    {
      heading: 'Co agent głosowy dla hotelu załatwia sam',
      paragraphs: [
        'Zakres ustalamy przed startem, bo dwudziestopokojowy hotel z restauracją działa inaczej niż pięciopokojowa agroturystyka prowadzona przez jedną rodzinę. Poniżej to, co w praktyce da się przekazać botowi bez udziału człowieka.',
      ],
      bullets: [
        'Sprawdzenie dostępności pokoju w wybranym terminie i podanie ceny, razem z informacją o śniadaniu i regulaminie anulowania.',
        'Zebranie terminu pobytu, liczby osób, rodzaju pokoju i danych kontaktowych. Na koniec gość może poprawić szczegóły zgłoszenia.',
        'Odpowiedzi na pytania powtarzalne: godziny śniadania, dostępność parkingu, zgoda na zwierzęta, klimatyzacja, odległość od centrum czy plaży.',
        'Zmiana terminu i anulowanie rezerwacji, także po godzinach pracy recepcji, zgodnie z zasadami ustalonymi przez obiekt.',
      ],
    },
    {
      heading: 'Rezerwacja pokoju i pytania przed przyjazdem',
      paragraphs: [
        'Rozmowa o rezerwacji wygląda podobnie za każdym razem: termin, liczba osób, czy z dzieckiem, czy z psem, czy potrzebne dodatkowe łóżko. Agent przechodzi przez te pytania po kolei i na koniec czyta całość na głos, żeby gość mógł poprawić datę, zanim się rozłączy.',
        'Przed wyceną ustalamy, skąd recepcja bierze informacje o wolnych pokojach. W systemie hotelowym (PMS) sprawdzamy, czy jego API udostępnia ceny i dostępność oraz czy przyjmuje rezerwacje. Sam odczyt liczby wolnych pokoi nie wystarczy do potwierdzenia pobytu.',
        'Załóżmy, że ostatni pokój dwuosobowy ktoś właśnie zarezerwował przez Booking.com. Warto sprawdzić, kiedy PMS pokaże tę zmianę i co zwróci przy próbie drugiej rezerwacji. Jeśli zespół prowadzi grafik w arkuszu, można zacząć od przyjmowania zgłoszeń. Gość dowiaduje się wtedy, kiedy recepcja potwierdzi dostępność.',
        'Gość płaci poza rozmową telefoniczną. Agent może podać kwotę zadatku i wyjaśnić, jak obiekt przyjmuje wpłaty, np. przelewem albo przez link przesłany SMS-em.',
      ],
    },
    {
      heading: 'Check-in po godzinach i sprawy gości w trakcie pobytu',
      paragraphs: [
        'Gość utknął w korku i dotrze po zamknięciu recepcji. Asystent może opisać dojazd po zmroku, wyjaśnić zasady samodzielnego zameldowania i wskazać kontakt na wypadek problemu z zamkiem.',
        'W trakcie pobytu telefony bywają drobne, ale pilne z perspektywy gościa. Brak ręczników w pokoju, słabe wifi, pytanie o godzinę wymeldowania, prośba o polecenie restauracji w okolicy. Bot odpowiada od razu tam, gdzie zna odpowiedź, a resztę przekazuje na miejsce, do osoby na dyżurze.',
        'Przed uruchomieniem ustalamy z hotelem, które sprawy wymagają pilnego przekazania rozmowy na dyżur. W pilotażu warto sprawdzić również sytuację, w której nikt nie odbierze pod pierwszym wskazanym numerem.',
        'Z obiektem uzgadniamy zakres przetwarzania danych gości, zasady dostępu do nagrań i czas ich przechowywania. Te ustalenia zapisujemy w umowie powierzenia.',
      ],
    },
    {
      heading: 'Kiedy voicebot w hotelu się nie opłaca',
      paragraphs: [
        'Pięciopokojowa agroturystyka z kilkoma telefonami tygodniowo nie ma po co wydawać 5 000 zł netto na wdrożenie i płacić co miesiąc za utrzymanie. Przy takim ruchu gospodarz odbierze telefon sam, między jednym a drugim obowiązkiem, i przez najbliższe lata wyjdzie taniej. Mówimy to na konsultacji, zanim ktokolwiek podpisze umowę.',
        'Drugi przypadek to obiekt bez jednego, aktualnego źródła prawdy o dostępności pokoi. Jeśli grafik trzeba dzwonić i sprawdzać u trzech osób naraz, bot nie ma z czego korzystać. Da się to poukładać, tylko wtedy pierwszym krokiem jest porządek w kalendarzu, nie voicebot.',
        'Trzeci przypadek jest najmniej techniczny. Część pensjonatów i gospodarstw agroturystycznych żyje z tego, że gość dzwoni i od razu słyszy gospodarza, który pamięta go z zeszłego roku i pyta o dzieci. To jest część doświadczenia, za które gość płaci, i żadna funkcja jej nie odda. Jeśli tak wygląda Wasza przewaga, zostawcie telefon w rękach człowieka. Ewentualnie dołóżcie bota tylko na noc, kiedy i tak nikt nie odbiera.',
        'Sensowny kandydat wygląda inaczej: kilkanaście do kilkudziesięciu połączeń dziennie, wyraźne godziny, w których telefon dzwoni bez odbioru, jeden aktualny grafik dostępności, i realna liczba rezerwacji, które przez to przepadają. Wtedy warto usiąść i policzyć to na spokojnie.',
      ],
    },
  ],
  howTo: {
    title: 'Jak wdrażamy voicebota w hotelu',
    steps: [
      {
        name: 'Bezpłatna konsultacja i przegląd ruchu telefonicznego',
        text: 'Sprawdzamy, ile połączeń przychodzi dziennie i w jakich godzinach telefon dzwoni bez odbioru. Jeśli z tych liczb wychodzi, że wdrożenie się nie zwróci, mówimy to od razu.',
      },
      {
        name: 'Weryfikacja grafiku dostępności pokoi',
        text: 'Ustalamy, gdzie u Was jest jedno, aktualne źródło prawdy o wolnych pokojach: system rezerwacji z API, arkusz czy kalendarz. Bez tego bot nie ruszy.',
      },
      {
        name: 'Spisanie cennika i zasad obiektu',
        text: 'Przechodzimy przez ceny, pakiety, godziny śniadania, zasady dotyczące zwierząt, dzieci i anulowania rezerwacji. To zwykle najdłuższa część projektu.',
      },
      {
        name: 'Scenariusze rozmów i granice przekazania do człowieka',
        text: 'Piszemy przebieg rozmowy o rezerwację i o sprawy gości w trakcie pobytu, ustalamy sytuacje, w których bot natychmiast przełącza na człowieka, i testujemy na części ruchu.',
      },
      {
        name: 'Start i miesięczna opieka',
        text: 'Po przełączeniu reszty ruchu aktualizujemy cennik przy zmianach sezonowych, monitorujemy jakość rozmów i rozwijamy scenariusze w ramach wybranego pakietu utrzymania.',
      },
    ],
  },
  useCases: {
    title: 'Do czego obiekty noclegowe używają agenta głosowego',
    items: [
      {
        title: 'Telefon w nocy i poza sezonem pracy recepcji',
        description:
          'Gość szuka noclegu na już albo dzwoni o dwudziestej trzeciej z pytaniem o jutrzejszy przyjazd. Agent odpowiada od razu, bez budzenia nikogo na piętrze.',
      },
      {
        title: 'Rezerwacja pokoju przez telefon',
        description:
          'Bot pyta o termin, liczbę osób i preferencje. Przy integracji umożliwiającej zapis może potwierdzić rezerwację po otrzymaniu odpowiedzi systemu hotelowego.',
      },
      {
        title: 'Pytania o udogodnienia',
        description:
          'Parking, śniadanie, zwierzęta, klimatyzacja, odległość od atrakcji. Powtarzalne pytania, które w sezonie potrafią zająć recepcji pół dnia.',
      },
      {
        title: 'Check-in po godzinach',
        description:
          'Gość przyjeżdża później niż planował. Bot wyjaśnia zasady samodzielnego zameldowania i podaje kontakt do osoby na dyżurze.',
      },
    ],
  },
  pricing: {
    title: 'Ile kosztuje voicebot dla hotelu',
    note: 'Ceny netto. Poza utrzymaniem doliczcie koszty telefonii i minut rozmów. Dla obiektu sezonowego warto porównać dwa miesiące, np. lipiec i listopad, na podstawie danych z centrali.',
    link: { label: 'Oblicz koszt rozmów w sezonie i poza nim', href: '/kalkulator-kosztu-voicebota' },
    rows: [
      {
        name: 'Wdrożenie',
        price: 'od 5 000 zł',
        description:
          'Jeden obiekt, podstawowy scenariusz obsługi pytań gości, konfiguracja głosu i testy. Integrację z systemem rezerwacji wyceniamy indywidualnie.',
      },
      {
        name: 'Utrzymanie Starter',
        price: '249 zł/mies.',
        description: 'Monitoring rozmów i drobne poprawki scenariuszy. Wsparcie mailowe.',
      },
      {
        name: 'Utrzymanie Standard i Premium',
        price: '499 albo 799 zł/mies.',
        description:
          'Rozwój scenariuszy, aktualizacje cennika sezonowego, priorytetowe wsparcie. W Premium dochodzą raporty z rozmów i najszybszy czas reakcji.',
      },
    ],
  },
  faq: [
    {
      question: 'Ile kosztuje voicebot dla hotelu?',
      answer:
        'Wdrożenie dla jednego obiektu w małym zakresie zaczyna się od 5 000 zł netto. Dla sieci obiektów lub przy integracji z PMS przygotowujemy osobną wycenę. Miesięcznie należy uwzględnić utrzymanie w wysokości 249, 499 albo 799 zł netto oraz opłaty za telefonię i minuty rozmów.',
    },
    {
      question: 'Skąd bot wie, które pokoje są wolne?',
      answer:
        'Przy dostępie do aktualnego grafiku w systemie hotelowym agent może sprawdzić wolne pokoje. Gdy dostępność weryfikuje pracownik, warto ustalić godzinę, do której recepcja odpowie na zgłoszenia z nocy.',
    },
    {
      question: 'Co, jeśli gość zadzwoni w sprawie awarii albo zagrożenia w nocy?',
      answer:
        'W scenariuszu nocnym ustalamy z hotelem, kiedy przekazać rozmowę do pracownika, jaki numer dyżurny wybrać i co zrobić, jeśli nikt nie odbierze. Te zasady trzeba przetestować przed przełączeniem połączeń z recepcji.',
    },
    {
      question: 'Czy bot obsłuży self check-in po godzinach pracy recepcji?',
      answer:
        'Może wyjaśnić ustaloną przez obiekt procedurę i powiedzieć, gdzie gość znajdzie instrukcje przesłane do jego rezerwacji. Sposób przekazywania indywidualnych danych dostępu ustalamy osobno z obiektem.',
    },
    {
      question: 'Czy warto wdrożyć voicebota w małym pensjonacie albo agroturystyce?',
      answer:
        'Porównajcie liczbę nieodebranych rozmów po godzinach z liczbą zapytań o pobyt. Przy kilku telefonach tygodniowo warto najpierw policzyć, ile dodatkowych rezerwacji musiałby przynieść agent, żeby pokryć koszty.',
    },
    {
      question: 'Ile trwa wdrożenie i czy da się posłuchać, jak to brzmi?',
      answer:
        'Proste wdrożenie dla jednego obiektu zwykle trwa 2–4 tygodnie od akceptacji wyceny. Przy sieci hoteli albo rozbudowanej integracji planujemy 1–3 miesiące. W sekcji „Zobacz także” znajdziecie nasze demo z pięcioma asystentami z innych branż.',
    },
  ],
  cta: {
    heading: 'Policzmy, ile rezerwacji przepada u Was po godzinach pracy recepcji',
    sub: 'Umów bezpłatną konsultację. Przejdziemy przez ruch telefoniczny, cennik i Wasz system rezerwacji. Jeśli wyjdzie, że wdrożenie się nie spina, powiemy to wprost.',
  },
  related: [
    { label: 'Wypróbuj demo pięciu asystentów', href: 'https://www.asystenciglosowi.xyz/' },
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'Branże', href: '/branze' },
    { label: 'Voicebot dla restauracji', href: '/branze/voicebot-dla-gastronomii' },
    { label: 'Voicebot dla biur nieruchomości', href: '/branze/voicebot-dla-nieruchomosci' },
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Bezpłatny kurs o voicebotach', href: '/akademia#podstawy' },
    { label: 'Ile kosztuje voicebot', href: '/blog/ile-kosztuje-voicebot' },
    { label: 'Voicebot a IVR', href: '/blog/voicebot-a-ivr' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
