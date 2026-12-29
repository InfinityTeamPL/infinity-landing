import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Agent głosowy AI — voicebot odbierający telefony 24/7',
  description:
    'Asystent telefoniczny AI dla firm. Posłuchaj polskiego voicebota, sprawdź wdrożenie od 5 000 zł netto i oblicz miesięczny koszt rozmów.',
  alternates: { canonical: '/uslugi/agent-glosowy-ai' },
  openGraph: {
    url: '/uslugi/agent-glosowy-ai',
    title: 'Agent głosowy AI — voicebot odbierający telefony 24/7',
    description:
      'Voicebot dla firm z naturalną polską mową (ElevenLabs). Odbiera połączenia, umawia terminy, przekierowuje do człowieka. Pierwsza konsultacja bezpłatna.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/uslugi/agent-glosowy-ai',
  breadcrumbLabel: 'Agent głosowy AI',
  h1: 'Agent głosowy AI — voicebot, który odbiera telefony 24/7',
  lead: 'Voicebot odbiera telefony po godzinach, odpowiada na pytania i przekazuje trudniejsze sprawy pracownikowi. W Infinity Tech wdrożenie jednego scenariusza na jednym numerze kosztuje od 5 000 zł netto i zwykle trwa 2–4 tygodnie. Miesięczny koszt zależy od pakietu utrzymania, telefonii i liczby minut rozmów.',
  leadLink: { label: 'Wypróbuj głosowe demo rozkładu jazdy', href: 'https://pks-gryfice-demo.vercel.app/' },
  serviceName: 'Agent głosowy AI',
  serviceDescription:
    'Wdrożenia agentów głosowych AI dla firm: voicebot do obsługi telefonicznej z naturalną polską mową (ElevenLabs), dostępny 24/7, zintegrowany z kalendarzem, CRM i centralą telefoniczną.',
  sections: [
    {
      heading: 'Czym agent głosowy AI różni się od IVR i nagrań?',
      paragraphs: [
        'Klasyczna automatyczna infolinia to drzewko wyboru: „wciśnij 1, aby połączyć się z recepcją, wciśnij 2, aby poznać godziny otwarcia". Dzwoniący musi wysłuchać całego menu i dopasować swoją sprawę do jednej z opcji. A gdy żadna nie pasuje, czeka na konsultanta albo się rozłącza. Nagrania z kolei tylko odtwarzają komunikat i nie odpowiedzą na żadne pytanie, które wykracza poza przygotowany tekst.',
        'Agent głosowy AI działa inaczej. Dzwoniący po prostu mówi, z czym dzwoni. Własnymi słowami, tak jak do człowieka. Voicebot rozumie intencję wypowiedzi, dopytuje, gdy czegoś mu brakuje, i prowadzi rozmowę do konkretnego rezultatu: umówionej wizyty, przekazanej informacji albo połączenia z właściwą osobą. Pamięta też kontekst. Jeśli rozmówca w połowie rozmowy zmieni temat, agent nie zaczyna od zera.',
      ],
      bullets: [
        'IVR wymaga wciskania klawiszy, agent głosowy AI rozumie swobodną mowę',
        'Nagranie odtworzy jeden komunikat i tyle. Voicebot odpowiada na pytania z bazy wiedzy firmy',
        'Do konsultanta w godzinach szczytu robi się kolejka, a agent obsługuje wielu dzwoniących równolegle',
        'Sztywne drzewko IVR nie poradzi sobie ze zmianą tematu w połowie rozmowy. Agent owszem',
      ],
    },
    {
      heading: 'Asystent telefoniczny AI z naturalną polską mową',
      paragraphs: [
        'W naszym demie zapytaj o autobus z Gryfic do Pobierowa w środę po siedemnastej, potem zmień dzień na piątek. Sprawdź, czy asystent pamięta godzinę i czy po jednym odsłuchaniu potrafisz powtórzyć odpowiedź.',
        'Korzystamy z technologii ElevenLabs. Głos i tempo dobieramy wspólnie z klientem. W próbkach warto uwzględnić lokalne nazwy, daty i liczby, które najczęściej padają na Waszej infolinii. Początek rozmowy powinien od razu wyjaśniać, że rozmówca ma do czynienia z AI.',
      ],
    },
    {
      heading: 'Co potrafi voicebot do obsługi telefonicznej?',
      paragraphs: [
        'Przed uruchomieniem ustalamy, skąd agent pobierze odpowiedzi i kiedy ma przekazać rozmowę dalej. Do podania godzin otwarcia wystarczy aktualna baza wiedzy. Zapisanie wizyty wymaga dostępu do kalendarza i potwierdzenia, że termin jest zarezerwowany. Zakres dobieramy do spraw, z którymi dzwonią klienci.',
      ],
      bullets: [
        'Odbieranie połączeń 24/7, także w weekendy, święta i poza godzinami pracy biura',
        'Umawianie, przekładanie i odwoływanie wizyt z zapisem bezpośrednio w kalendarzu firmy',
        'Informowanie o rozkładach, terminach, cenach, godzinach otwarcia i statusie sprawy',
        'Przekierowanie rozmowy do właściwego pracownika, gdy sprawa wymaga człowieka',
        'Zbieranie danych kontaktowych i tematu rozmowy z prośbą o oddzwonienie, gdy nikt nie może odebrać',
        'Zapisywanie notatki z każdej rozmowy w CRM, żeby zespół widział pełną historię kontaktu',
      ],
    },
    {
      heading: 'Jak porównać asystentów telefonicznych przed wyborem?',
      paragraphs: [
        'Skorzystaj z tych samych trzech prób u każdego dostawcy. Poproś o konkretny termin, zmień zdanie w połowie rozmowy, a na końcu zapytaj o usługę spoza oferty. Zapisz, czy agent poprawnie odczytał datę, uwzględnił zmianę i zaproponował kontakt z pracownikiem, gdy zabrakło informacji.',
        'W pilotażu sprawdź też, ile spraw udało się załatwić bez ponownego telefonu. Podziel koszt utrzymania, telefonii i rozmów za dany miesiąc przez liczbę zakończonych w ten sposób spraw. Przy porównywaniu ofert warto obok tej kwoty zapisać jednorazową cenę wdrożenia.',
      ],
    },
    {
      heading: 'Przetestuj na żywo',
      paragraphs: [
        'W obu naszych demonstracjach rozmawiasz przez mikrofon w przeglądarce. Odnośniki znajdziesz na dole strony w sekcji „Zobacz także”. Korzystaj z fikcyjnych danych.',
      ],
      bullets: [
        'Nasze demo rozkładu jazdy obejmuje 6 przystanków w Gryficach i 276 odjazdów. Możesz zapytać o dni kursowania i godzinę odjazdu. Ceny biletów i opóźnienia wykraczają poza zakres dema. Przygotowaliśmy je na publicznych danych z własnej inicjatywy. Przewoźnik nie zlecał nam tego projektu.',
        'W demonstracji pięciu asystentów możesz porozmawiać z Ewą z wirtualnej rejestracji, zapytać Zofię o prezentację mieszkania albo wypróbować głosy Tomka, Oli i Kuby.',
      ],
    },
    {
      heading: 'Kiedy voicebot dla firm ma sens?',
      paragraphs: [
        'Voicebot dla firm sprawdza się wszędzie tam, gdzie telefon jest ważnym kanałem kontaktu, a duża część rozmów jest powtarzalna: pytania o godziny, terminy, ceny, dostępność, status sprawy. Jeśli recepcja albo sekretariat spędza godziny na odpowiadaniu wciąż na te same pytania, to naturalne pierwsze zadanie dla agenta.',
        'Drugi typowy sygnał to nieodebrane połączenia. Każdy telefon, którego nikt nie odebrał (bo było po godzinach, bo linia była zajęta, bo pracownik obsługiwał klienta przy ladzie), to potencjalnie utracona wizyta, rezerwacja albo zlecenie. Ile takich telefonów przepada miesięcznie, zwykle nikt w firmie nie wie, dopóki nie zacznie ich liczyć. Agent głosowy AI nie zastępuje zespołu: przejmuje rozmowy proste i powtarzalne, a ludzi odciąża do spraw, w których naprawdę są potrzebni. Wdrożenie zaczynamy od wąskiego zakresu i rozszerzamy go, gdy agent udowodni swoją wartość na realnych rozmowach.',
      ],
    },
    {
      heading: 'Kiedy voicebot się nie sprawdzi',
      paragraphs: [
        'Automatyzacja telefonu ma sens tam, gdzie rozmowy się powtarzają. Tam, gdzie każda rozmowa jest inna i wymaga negocjacji albo oceny sytuacji na bieżąco, agent pomoże mniej, niż mogłoby się wydawać. Windykacja z targowaniem się o warunki spłaty, sprzedaż wymagająca osobistego przekonania klienta, rozmowy kryzysowe: to obszary, w których telefon zostawiamy człowiekowi.',
        'Druga sytuacja to po prostu za mało telefonów. Firma odbierająca kilkanaście połączeń tygodniowo, w większości już dziś załatwianych sprawnie, nie odzyska kosztu wdrożenia szybko. Mówimy to wprost na konsultacji, zanim padnie jakakolwiek wycena. Czasem kończy się na tym, że odradzamy wdrożenie i proponujemy coś prostszego, na przykład lepiej opisaną stronę z odpowiedziami na najczęstsze pytania.',
      ],
      bullets: [
        'Mniej niż kilkadziesiąt połączeń miesięcznie, gdzie niemal każde jest inne',
        'Rozmowy wymagające negocjacji ceny albo warunków, nie samego przekazania informacji',
        'Sytuacje kryzysowe i skargi, gdzie liczy się ludzki ton rozmowy',
        'Sprawy prawne i finansowe, gdzie błędna odpowiedź kosztuje więcej niż zaoszczędzony czas',
      ],
    },
  ],
  howTo: {
    title: 'Jak wdrażamy agenta głosowego AI',
    steps: [
      {
        name: 'Bezpłatna konsultacja i analiza połączeń',
        text: 'Rozmawiamy o tym, kto i po co dzwoni do Twojej firmy, ile połączeń pozostaje nieodebranych i które rozmowy się powtarzają. Na tej podstawie wskazujemy zakres, w którym agent da najszybszy efekt, i przedstawiamy wycenę.',
      },
      {
        name: 'Projekt scenariuszy rozmów i bazy wiedzy',
        text: 'Wspólnie ustalamy, co agent ma wiedzieć i jak prowadzić rozmowę: powitanie, odpowiedzi na najczęstsze pytania, zasady umawiania terminów i reguły przekazywania rozmowy do pracownika.',
      },
      {
        name: 'Konfiguracja głosu i integracje',
        text: 'Dobieramy głos w technologii ElevenLabs i łączymy agenta z Twoją telefonią, kalendarzem oraz systemem CRM lub rezerwacyjnym, żeby działał na danych, z których firma korzysta na co dzień.',
      },
      {
        name: 'Testy na realnych rozmowach',
        text: 'Przed uruchomieniem testujemy agenta na próbnych połączeniach i różnych wariantach pytań, także tych zadanych niewyraźnie albo nietypowo. Poprawiamy scenariusze, aż rozmowy przebiegają płynnie.',
      },
      {
        name: 'Uruchomienie i utrzymanie',
        text: 'Agent zaczyna odbierać prawdziwe połączenia. W ramach pakietu utrzymania monitorujemy jakość rozmów, rozbudowujemy bazę wiedzy o nowe pytania i wprowadzamy zmiany, gdy zmienia się oferta firmy.',
      },
    ],
  },
  useCases: {
    title: 'Zastosowania agenta głosowego AI',
    items: [
      {
        title: 'Recepcjonistka AI w firmie',
        description:
          'Odbiera telefony do biura, informuje o ofercie i godzinach pracy, łączy z właściwym działem i zapisuje temat rozmowy, gdy nikt nie może odebrać.',
      },
      {
        title: 'Transport i przewozy',
        description:
          'Asystent może podawać godziny odjazdów i dni kursowania na podstawie rozkładu udostępnionego przez przewoźnika. Wdrożenie wymaga ustalenia, jak i kiedy aktualizować dane.',
      },
      {
        title: 'Przychodnie i gabinety',
        description:
          'Rejestracja pacjentów przez telefon: umawia, przekłada i odwołuje wizyty bez angażowania rejestracji, informuje o przygotowaniu do badań i dostępnych terminach, również po godzinach.',
      },
      {
        title: 'Biura nieruchomości',
        description:
          'Kwalifikuje leady z ogłoszeń: pyta o budżet, lokalizację i oczekiwania, a zainteresowanym klientom umawia prezentacje nieruchomości z agentem.',
      },
      {
        title: 'Salony i warsztaty',
        description:
          'Recepcja salonu beauty lub warsztatu: przyjmuje rezerwacje terminów usług, sprawdza dostępność w kalendarzu i potwierdza szczegóły z klientem.',
      },
      {
        title: 'Urzędy i administracja',
        description:
          'Infolinia urzędu: informuje o godzinach pracy, wymaganych dokumentach i sposobie załatwienia sprawy, odciążając pracowników od powtarzalnych pytań mieszkańców.',
      },
    ],
  },
  pricing: {
    title: 'Ile kosztuje agent głosowy AI?',
    note: 'Ceny netto. Przy 300 rozmowach po 2 minuty zaplanuj 600 minut miesięcznie. Do pakietu utrzymania dolicz opłaty stałe za telefonię oraz koszt tych minut według stawek za połączenia, przetwarzanie mowy i korzystanie z modelu AI.',
    link: { label: 'Policz koszt dla swojej liczby połączeń', href: '/kalkulator-kosztu-voicebota' },
    rows: [
      {
        name: 'Wdrożenie',
        price: 'od 5 000 zł',
        description:
          'Jeden scenariusz na jednym numerze, konfiguracja głosu i testy. Połączenie z CRM lub systemem rezerwacji wyceniamy indywidualnie.',
      },
      {
        name: 'Utrzymanie Starter',
        price: '249 zł/mies.',
        description: 'Monitoring działania agenta i drobne poprawki w bazie wiedzy.',
      },
      {
        name: 'Utrzymanie Standard',
        price: '499 zł/mies.',
        description: 'Regularna rozbudowa scenariuszy, raporty z rozmów, priorytetowe wsparcie.',
      },
      {
        name: 'Utrzymanie Premium',
        price: '799 zł/mies.',
        description: 'Pełna opieka: rozwój agenta, zmiany integracji, konsultacje i szybki czas reakcji.',
      },
    ],
  },
  faq: [
    {
      question: 'Ile kosztuje wdrożenie agenta głosowego AI?',
      answer:
        'Od 5 000 zł netto za jeden proces, np. przyjmowanie próśb o oddzwonienie. Jeśli agent ma sprawdzać zamówienia lub zapisywać rezerwacje w Twoim systemie, wycenę przygotujemy po sprawdzeniu integracji. Miesięczne utrzymanie kosztuje od 249 do 799 zł netto. Osobno płacisz za telefonię i minuty rozmów.',
    },
    {
      question: 'Jak długo trwa wdrożenie voicebota?',
      answer:
        'Przy jednym scenariuszu zwykle są to 2–4 tygodnie od akceptacji wyceny. Kilka scenariuszy i integracje z systemami firmy zajmują zwykle 1–3 miesiące. Termin zależy m.in. od tego, kiedy otrzymamy dostęp do centrali telefonicznej oraz dokumentację systemów.',
    },
    {
      question: 'Co ustalić w sprawie danych rozmówców i RODO?',
      answer:
        'Przed wdrożeniem warto ustalić, jakie dane trafiają do operatora telefonii, usług przetwarzania mowy i systemów firmy. Uzgadniamy, czy rozmowy będą nagrywane, kto może odsłuchać nagrania i kiedy mają być usuwane. Pomagamy też przygotować informacje dla dzwoniących i umowę powierzenia przetwarzania danych.',
    },
    {
      question: 'Czy voicebot naprawdę brzmi naturalnie po polsku?',
      answer:
        'Możesz to ocenić w naszych demonstracjach. Przed startem odsłuchaj też próbki z nazwami i skrótami, których używają Twoi klienci. Dopasujemy tempo i ton do rodzaju rozmów.',
    },
    {
      question: 'Co się dzieje, gdy agent nie zna odpowiedzi?',
      answer:
        'Dla pytań spoza bazy wiedzy ustalamy z zespołem sposób przekazania sprawy. W godzinach pracy może to być połączenie z pracownikiem, a wieczorem zapisanie tematu i numeru do oddzwonienia. W pilotażu sprawdzamy, czy agent rozpoznaje takie sytuacje, i poprawiamy błędne odpowiedzi.',
    },
    {
      question: 'Czy agenta można zintegrować z kalendarzem i CRM?',
      answer:
        'Możemy połączyć agenta z kalendarzem, CRM i centralą telefoniczną. Sprawdzimy, czy dany system pozwala odczytywać terminy, zapisywać rezerwacje i aktualizować dane klienta. Jeśli pozwala tylko na odczyt, agent może zebrać prośbę o zmianę do potwierdzenia przez pracownika.',
    },
  ],
  cta: {
    heading: 'Sprawdź, ile połączeń odbierze za Ciebie agent głosowy AI',
    sub: 'Pierwsza konsultacja jest bezpłatna. Przeanalizujemy, które rozmowy w Twojej firmie może przejąć voicebot, i przedstawimy konkretną wycenę.',
  },
  related: [
    { label: 'Porównanie dostawców voicebotów', href: '/blog/porownanie-voicebotow' },
    { label: 'Demo: zapytaj o autobus', href: 'https://pks-gryfice-demo.vercel.app/' },
    { label: 'Demo: 5 asystentów branżowych', href: 'https://www.asystenciglosowi.xyz/' },
    { label: 'Ile kosztuje voicebot: porównanie cenników', href: '/blog/ile-kosztuje-voicebot' },
    { label: 'Chatbot AI dla firm', href: '/uslugi/chatbot-ai' },
    { label: 'Voicebot czy chatbot: co wybrać', href: '/blog/voicebot-czy-chatbot' },
    { label: 'Kiedy warto zachować IVR i jak porównać go z voicebotem', href: '/blog/voicebot-a-ivr' },
    { label: 'Automatyzacja procesów AI', href: '/uslugi/automatyzacja-procesow-ai' },
    { label: 'Automatyzacja obsługi klienta', href: '/uslugi/automatyzacja-obslugi-klienta' },
    { label: 'Voicebot dla przychodni', href: '/branze/voicebot-dla-przychodni' },
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Bezpłatny kurs o voicebotach', href: '/akademia#podstawy' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} consultationPilot="voicebot" />;
}
