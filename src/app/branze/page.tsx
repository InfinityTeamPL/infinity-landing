import type { Metadata } from 'next';
import {
  Faq, NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Sekcja, Wiersz, WierszeLinkow, Wyrozniki, style,
} from '@/components/wspolne';

export const metadata: Metadata = {
  title: 'AI dla branż: gdzie agenci sprawdzają się najlepiej',
  description:
    'Przychodnie, e-commerce, gastronomia, transport, kancelarie, administracja. Gdzie agenci AI pomagają, czego nie zrobią i jak zacząć od pilotażu.',
  alternates: { canonical: '/branze' },
  openGraph: {
    url: '/branze',
    title: 'AI dla branż w Infinity Tech',
    description: 'Agenci głosowi i automatyzacja w przychodniach, rekrutacji, transporcie i usługach.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

// Branże z własną stroną
const WITH_PAGE = [
  {
    href: '/branze/voicebot-dla-przychodni',
    title: 'Przychodnie i gabinety',
    lead: 'Całodobowa obsługa telefonów. W zależności od dostępu do terminarza agent może zapisać wizytę lub przekazać rejestracji prośbę o kontakt.',
  },
  {
    href: '/branze/ai-w-rekrutacji',
    title: 'Rekrutacja i agencje pracy',
    lead: 'Selekcja CV według Waszych kryteriów, wstępny screening i umawianie rozmów. Decyzje zostają po stronie rekrutera. AI zdejmuje z niego przeklikiwanie i telefony.',
  },
  {
    href: '/branze/program-dla-przewoznikow-autobusowych',
    title: 'PKS i przewoźnicy autobusowi',
    lead: 'Przychód z każdej linii i każdego kursu, policzony z raportu systemu biletowego. Program działa w PGZK-Jasiel, a na rozmowie pokazujemy go na danych przykładowych.',
  },
  {
    href: '/branze/voicebot-dla-transportu',
    title: 'Transport i przewozy',
    lead: 'Infolinia z rozkładami jazdy, statusami kursów i reklamacjami. Nasze demo na publicznych danych rozkładowych regionalnego przewoźnika pokazuje, jak to brzmi.',
  },
  {
    href: '/branze/voicebot-dla-salonow',
    title: 'Salony, warsztaty i usługi',
    lead: 'Recepcja, która odbiera telefon, gdy pracownik ma ręce zajęte klientem. Rezerwuje terminy, przekłada wizyty i przypomina o nich dzień wcześniej.',
  },
  {
    href: '/branze/ai-dla-administracji',
    title: 'Administracja i urzędy',
    lead: 'Infolinia bez kolejki: statusy spraw, wymagane dokumenty, kierowanie do właściwego wydziału. Dane obywateli zostają na serwerach w Polsce.',
  },
  {
    href: '/branze/voicebot-dla-wodociagow',
    title: 'Wodociągi i spółki komunalne',
    lead: 'Odczyty liczników, zgłoszenia usterek i terminy odbioru odpadów przez telefon. Pilna awaria od razu trafia do dyżurnego.',
  },
  {
    href: '/branze/chatbot-dla-sklepu-internetowego',
    title: 'Sklepy internetowe i e-commerce',
    lead: 'Odpowiedzi na „gdzie jest moja paczka" o drugiej w nocy, zwroty, dostępność wariantów i pytania przed zakupem. Jeden agent na czacie, w Messengerze i na WhatsAppie.',
  },
  {
    href: '/branze/voicebot-dla-gastronomii',
    title: 'Restauracje i gastronomia',
    lead: 'Telefon dzwoni w piątek o dziewiętnastej, czyli wtedy, gdy nikt nie ma go jak odebrać. Agent przyjmuje rezerwacje, odpowiada o menu i potwierdza terminy.',
  },
  {
    href: '/branze/voicebot-dla-nieruchomosci',
    title: 'Biura nieruchomości',
    lead: 'Telefon o ofercie dzwoni, gdy agent stoi na prezentacji. Bot odpowiada o metrażu i cenie, wstępnie kwalifikuje zainteresowanego i umawia oglądanie.',
  },
  {
    href: '/branze/ai-dla-kancelarii',
    title: 'Kancelarie prawne',
    lead: 'Sekretariat odciążony z powtarzalnych pytań i przeszukiwanie własnego archiwum pism z podaniem źródła. Agent nie udziela porad prawnych i nie zastępuje prawnika.',
  },
  {
    href: '/uslugi/automatyzacja-hr',
    title: 'Kadry, płace i biura rachunkowe',
    lead: 'Agent, który zna Kodeks pracy, cytuje konkretny artykuł i pokazuje źródło. Generuje dokumenty kadrowe i pilnuje terminów ZUS oraz PIT.',
  },
  {
    href: '/branze/voicebot-dla-hotelu',
    title: 'Hotele, pensjonaty i agroturystyka',
    lead: 'Po godzinach pracy recepcji agent odpowiada na pytania gości. Jeśli hotelowy system rezerwacji pozwala na zapis, może również potwierdzić pobyt.',
  },
];

// Wzorce, które powtarzają się niezależnie od branży
const PATTERNS = [
  {
    title: 'Powtarzalne pytania',
    text: 'Jeśli ktoś codziennie tłumaczy to samo (godziny otwarcia, status zamówienia, jakie dokumenty przynieść), wystarczy spisać te odpowiedzi raz.',
  },
  {
    title: 'Telefon jako wąskie gardło',
    text: 'Dwie osoby przy słuchawkach nie obsłużą trzeciego dzwoniącego. Agent prowadzi kilka rozmów naraz, więc nikt nie słyszy sygnału zajętości. To akurat działa bardzo przewidywalnie.',
  },
  {
    title: 'Dane rozproszone po systemach',
    text: 'Gdy pracownik musi zajrzeć do kalendarza, arkusza i skrzynki, żeby odpowiedzieć na jedno pytanie, to zadanie dla automatyzacji.',
  },
  {
    title: 'Praca poza godzinami',
    text: 'Agent odbiera telefon o 22:00, kiedy rejestracja już nie pracuje, i zapisuje sprawę tak, żeby rano ktoś ją tylko dokończył.',
  },
  {
    title: 'Sezonowe piki',
    text: 'Przed sezonem sprawdźcie, ile połączeń naraz ma obsłużyć agent i jak większy ruch wpłynie na rachunek za minuty rozmów.',
  },
];

// Uczciwe granice: czego agent nie zrobi
const LIMITS = [
  {
    title: 'Nie zastąpi eksperta w nietypowej sprawie',
    text: 'Agent jest dobry w tym, co się powtarza. Kiedy pacjent opisuje objawy spoza wszystkich scenariuszy albo klient dzwoni z nietypową reklamacją, rozmowa idzie do człowieka. Prośba o pracownika musi działać zawsze. To warunek każdego naszego wdrożenia.',
  },
  {
    title: 'Nie podejmuje decyzji ze skutkiem prawnym ani finansowym',
    text: 'Agent przygotuje dokument, wskaże przepis i policzy termin, ale podpis i decyzja kadrowa zostają po stronie człowieka. Dlatego Superkadrowa cytuje konkretny artykuł Kodeksu pracy i pokazuje źródło, żeby dało się to sprawdzić w minutę.',
  },
  {
    title: 'Potrzebuje uporządkowanych danych',
    text: 'Jeśli cennik krąży po firmie w trzech wersjach, a grafik istnieje głównie w głowie kierownika, agent nie ma z czego korzystać. Bywa, że pierwszy etap wdrożenia to zwykłe poukładanie informacji.',
  },
  {
    title: 'Nie nadąży za danymi, których nikt nie aktualizuje',
    text: 'Agent mówi to, co ma w źródle. Jeśli godziny zmieniają się w piątek po południu, a plik z godzinami raz na dwa tygodnie, dzwoniący usłyszy nieaktualną informację i będzie miał rację, mając pretensje. Dlatego przy wdrożeniu pytamy nie o to, czy dane istnieją, tylko kto je zmienia i jak szybko. To pytanie bywa niewygodne, bo odpowiedź często brzmi „nikt konkretny".',
  },
  {
    title: 'Nie naprawi procesu, który i tak nie działa',
    text: 'Jeśli ludzie dzwonią głównie dlatego, że nie mogą niczego znaleźć na stronie, agent odbierze te telefony i problem zniknie z widoku, ale nie z firmy. Czasem najtańszą poprawką jest przepisanie jednego akapitu w cenniku. Mówimy o tym na konsultacji, choć nie zarabiamy na tym ani złotówki.',
  },
];

// Co warto mieć przed pierwszą rozmową z nami
const PREP = [
  {
    title: 'Ile tych telefonów naprawdę jest',
    text: 'Wystarczy raport z centrali albo tydzień liczenia kreską na kartce. Bez tej liczby rozmowa o tym, czy wdrożenie się zwróci, jest zgadywanką po obu stronach. Nasza też.',
  },
  {
    title: 'Pięć pytań, które słyszycie najczęściej',
    text: 'Nie trzeba ankiety ani analizy. Zwykle wystarczy zapytać osobę, która odbiera telefon, co ją najbardziej męczy. Odpowiedź pada w kilkanaście sekund i bywa trafniejsza niż niejeden raport.',
  },
  {
    title: 'Miejsce, w którym leżą aktualne dane',
    text: 'Cennik, godziny, grafik, lista usług. Format ma mniejsze znaczenie, niż się wydaje. Ważniejsze jest to, kto ma prawo te dane zmienić i czy robi to tego samego dnia.',
  },
  {
    title: 'Zgoda na to, że część rozmów pójdzie do człowieka',
    text: 'Agent, który nie oddaje nic, nie istnieje. Trzeba więc z góry ustalić, kto przejmuje przekazane sprawy i w jakim czasie. Najgorszy wariant to skrzynka, do której nikt nie zagląda.',
  },
];

const FAQ = [
  {
    question: 'Czy AI zadziała w mojej niszy?',
    answer:
      'Nie znamy każdej branży, ale znamy procesy, a te powtarzają się niezależnie od tego, czy sprzedajecie części do maszyn rolniczych, czy prowadzicie gabinet. Jeśli ktoś u Was odbiera te same telefony albo przepisuje dane między systemami, jest o czym rozmawiać. Na bezpłatnej konsultacji przechodzimy przez jeden proces i mówimy, czy to się spina.',
  },
  {
    question: 'Ile trzeba danych na start?',
    answer:
      'Mniej, niż się wydaje. Do pierwszej wersji zwykle wystarcza to, co i tak macie: cennik, godziny pracy, listę usług i najczęstsze pytania klientów. Superkadrowa korzysta z ponad 40 aktów prawnych i 900 dokumentów, ale to efekt miesięcy pracy, nie warunek startu. Zaczynamy wąsko i dokładamy wiedzę tam, gdzie widać, o co ludzie naprawdę pytają.',
  },
  {
    question: 'Czy pacjenci i klienci akceptują rozmowę z AI?',
    answer:
      'Akceptują, jeśli sprawa zostaje załatwiona i jeśli od razu wiedzą, z kim rozmawiają. Nasi agenci przedstawiają się na starcie jako asystent automatyczny. To uczciwe wobec dzwoniącego i bezpieczniejsze prawnie. Prośba o człowieka zawsze działa. Dziesięć minut w kolejce na infolinii irytuje bardziej niż bot, który odbiera po drugim sygnale.',
  },
  {
    question: 'Co z językiem polskim, gwarą i skrótami branżowymi?',
    answer:
      'Polszczyzna jest u nas domyślna, nie dodatkiem. Głosy budujemy na ElevenLabs, z odmianą i normalną intonacją. Ze skrótami bywa różnie: L4, PIT-11 czy nazwy przystanków agent rozpozna, jeśli dostanie ich listę, dlatego w testach zbieramy słownictwo Waszych klientów, łącznie z wersjami potocznymi. Silny akcent albo głośnik w aucie potrafią sprawić kłopot. Wtedy agent dopyta zamiast zgadywać.',
  },
  {
    question: 'Czy da się zacząć od pilotażu?',
    answer:
      'Tak i zwykle tak właśnie robimy. Najczęstszy wariant to agent na części ruchu: po godzinach pracy biura albo na jednym numerze i jednym typie sprawy. Po kilku tygodniach w nagraniach widać, co działa, a co trzeba przepisać. Małe wdrożenie zamyka się w 2 do 4 tygodni, większe w 1 do 3 miesięcy. Ceny startują od 5 000 zł netto plus utrzymanie od 249 zł miesięcznie.',
  },
  {
    question: 'Co się dzieje, gdy agent czegoś nie wie?',
    answer:
      'Mówi, że nie wie, i przekazuje sprawę dalej. To nie awaria, tylko ustawienie. Agent odpowiada z podpiętego źródła, a nie z ogólnej wiedzy modelu, więc poza tym źródłem woli zamilknąć niż zgadywać. Najlepiej słychać to w naszym demie na danych rozkładowych regionalnego przewoźnika, gdzie przy każdej odpowiedzi widać, skąd wzięła się godzina. Uczciwie: przez pierwsze tygodnie agent odsyła do człowieka częściej, niż byśmy chcieli. Wtedy siadamy do nagrań i dopisujemy brakujące odpowiedzi.',
  },
  {
    question: 'Czy nie uzależnimy się od Was na zawsze?',
    answer:
      'Model językowy może działać na Waszych kluczach API, więc rachunek i historia zapytań zostają po Waszej stronie. Platformę ClawLabs udostępniamy również w wariancie self-hosted. Wolelibyśmy oczywiście, żebyście zostali. Tylko że przewagę chcemy budować na robocie, a nie na tym, że nie da się od nas wyjść.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: 'https://www.infinityteam.io' },
        { '@type': 'ListItem', position: 2, name: 'Branże', item: 'https://www.infinityteam.io/branze' },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Branże, w których wdrażamy agentów AI',
      itemListElement: WITH_PAGE.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.title,
        url: `https://www.infinityteam.io${s.href}`,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function BranzeHub() {
  return (
    <Podstrona tutaj="Branże" dane={jsonLd}>
      <NaglowekStrony
        tytul="AI dla branż"
        lead="Technologia jest ta sama, ale sensowne zastosowanie wygląda inaczej w przychodni, a inaczej w firmie transportowej. Poniżej branże, w których pracujemy najczęściej, razem z tym, co agent w nich faktycznie robi. I z tym, czego nie zrobi."
      />

      <WierszeLinkow
        maly
        pozycje={WITH_PAGE.map((b) => ({ href: b.href, tytul: b.title, opis: b.lead }))}
        dalej="Zobacz szczegóły"
      />

      <Sekcja
        tytul="Co łączy branże, w których AI faktycznie pomaga"
        opis="Wdrożenie w przychodni wygląda inaczej niż w firmie transportowej, ale problem pod spodem bywa ten sam. Sprawdzamy zwykle pięć rzeczy. Jeśli widać przynajmniej dwie z nich, jest o czym rozmawiać."
      >
        <Wyrozniki pozycje={PATTERNS} />
      </Sekcja>

      <Sekcja
        tytul="Czego agent nie zrobi"
        opis="Najgorsze wdrożenia to te, w których ktoś na starcie obiecał za dużo. Dlatego granice pokazujemy od razu."
      >
        <Wyrozniki pozycje={LIMITS} />
        <p className={style.podSiatka}>
          Zdarza się, że po konsultacji odradzamy wdrożenie. Przy 20 telefonach w tygodniu sam koszt utrzymania
          zwracałby się latami.
        </p>
      </Sekcja>

      <Sekcja
        tytul="Co warto mieć przed pierwszą rozmową z nami"
        opis="Nic z tego nie jest wymagane, konsultacja jest bezpłatna i nikt nie odeśle Was z listą zadań domowych. Ale gdy te cztery rzeczy są pod ręką, zamiast godziny ogólników wychodzi konkretna odpowiedź, czy to się u Was spina."
      >
        <Wyrozniki pozycje={PREP} />
      </Sekcja>

      <Wiersz tytul="Przykłady z naszych dem">
        <p>
          Zamiast opisywać, jak to brzmi, wolimy pokazać. Demo głosowe zbudowaliśmy sami, na publicznie dostępnych
          danych rozkładowych regionalnego przewoźnika. To nasza prezentacja techniczna. Przewoźnik nie jest naszym klientem i
          nie będziemy tego sugerować. Agent zna 6 przystanków i 276 odjazdów, a przy każdej odpowiedzi podaje
          źródło, z którego wziął godzinę. To ważniejsze, niż się wydaje: agenta, który pokazuje dane, można
          sprawdzić. Adres: pks-gryfice-demo.vercel.app.
        </p>
        <p>
          Drugie demo to pięcioro asystentów z różnych branż: Tomek obsługuje transport, Ewa medycynę, Zofia
          nieruchomości, Ola usługi, a Kuba administrację. Każde ma inny scenariusz rozmowy i inny zakres wiedzy.
          Dobrze słychać, jak ten sam silnik zmienia charakter w zależności od tego, czym się go nakarmi. Adres:
          asystenciglosowi.xyz.
        </p>
        <div className={style.akcje}>
          <Przycisk href="https://pks-gryfice-demo.vercel.app" zewnetrzny>
            Demo głosowe na rozkładach jazdy
          </Przycisk>
          <Przycisk href="https://www.asystenciglosowi.xyz" zewnetrzny wariant="obrys">
            Pięcioro asystentów branżowych
          </Przycisk>
        </div>
      </Wiersz>

      <Faq pytania={FAQ} />

      <PasKontaktu
        tytul="Nie ma tu Twojej branży?"
        opis="To nie problem, wzorce się powtarzają. Jeśli w firmie ktoś odbiera te same telefony albo przepisuje dane między systemami, jest co automatyzować. Opowiedz nam o swoim procesie, a powiemy, czy to ma sens."
      >
        <Przycisk href="/#kontakt" wariant="ciemny">Umów bezpłatną konsultację</Przycisk>
      </PasKontaktu>
    </Podstrona>
  );
}
