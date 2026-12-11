import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'Ile trwa wdrożenie agenta AI w firmie? Etapy i terminy',
  description:
    'Mały agent AI startuje w 2–4 tygodnie, większy projekt z integracjami trwa 1–3 miesiące. Z czego składa się harmonogram, co go wydłuża i co da się skrócić.',
  alternates: { canonical: '/blog/ile-trwa-wdrozenie-agenta-ai' },
  openGraph: {
    url: '/blog/ile-trwa-wdrozenie-agenta-ai',
    title: 'Ile trwa wdrożenie agenta AI w firmie? Etapy i terminy',
    description:
      'Chatbot, voicebot z kalendarzem, automatyzacja kilku kroków: ile trwa każdy z tych projektów, na co się czeka najdłużej i co firma może skrócić sama.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/ile-trwa-wdrozenie-agenta-ai',
  title: 'Ile trwa wdrożenie agenta AI w firmie? Etapy i terminy',
  description:
    'Mały agent AI startuje w 2–4 tygodnie, większy projekt z integracjami trwa 1–3 miesiące. Z czego składa się harmonogram, co go wydłuża i co da się skrócić.',
  datePublished: '2026-12-09',
  sections: [
    {
      paragraphs: [
        'Wdrożenie agenta AI w firmie trwa od dwóch do czterech tygodni, jeśli chodzi o jeden proces na jednym kanale, na przykład chatbota na stronę albo prostego voicebota. Projekty z kilkoma kanałami i integracjami z systemami firmowymi zajmują od jednego do trzech miesięcy. O tym, gdzie w tych widełkach wyląduje konkretna firma, rzadko decyduje technologia. Częściej to, jak szybko przychodzą materiały, dostępy i decyzje.',
        'Tyle krótko. Dalej rozpisujemy, z czego ten czas się składa, na co się czeka najdłużej i jak wyglądają przykładowe harmonogramy dla trzech typowych projektów. Jeśli szukacie raczej przewodnika, od czego w ogóle zacząć z AI, jest osobny tekst: jak wdrożyć AI w firmie. Ten jest o kalendarzu.',
      ],
    },
    {
      heading: 'Z czego składa się harmonogram',
      paragraphs: [
        'Każdy projekt, który robimy, przechodzi przez te same części. Różni się ich waga. Przy chatbocie na stronę integracji prawie nie ma, za to dużo czasu idzie na bazę wiedzy. Przy voicebocie, który zapisuje wizyty, sporo zjada telefonia i kalendarz.',
      ],
      bullets: [
        'Zebranie wiedzy i odpowiedzi na częste pytania. Oferta, cennik, procedury, lista spraw, z którymi ludzie dzwonią albo piszą. Jeśli to wszystko jest spisane w jednym miejscu, idzie szybko. Jeśli siedzi w mailach i w głowie osoby z recepcji, to najdłuższa część całego projektu.',
        'Scenariusze rozmów i granice agenta. Co agent mówi na powitanie, o co dopytuje, kiedy oddaje sprawę człowiekowi i komu konkretnie. Technicznie to drobiazg, ale decyzję musi podjąć firma.',
        'Integracje z kalendarzem, CRM, systemem rezerwacji albo centralą telefoniczną. Każda to osobna robota i osobne testy. Agent, który tylko odpowiada, nie potrzebuje żadnej z nich.',
        'Dobór głosu, jeśli to voicebot. Głos budujemy na ElevenLabs, a przed startem klient odsłuchuje próbki i wybiera ten, który pasuje do firmy. Zwykle zajmuje to mniej czasu niż ustalenie, kto ma ostatnie słowo przy wyborze.',
        'Testy na próbnych rozmowach i nagraniach. Dzwonimy i piszemy tak, jak robią to prawdziwi klienci: niewyraźnie, nie po kolei, z pytaniem spoza scenariusza. Poprawiamy, aż rozmowy idą płynnie.',
        'Pilotaż na części ruchu. Agent dostaje najpierw kawałek, na przykład połączenia po godzinach pracy albo jeden typ sprawy. Pracownik przegląda odpowiedzi, trudniejsze przypadki przejmuje sam.',
        'Poprawki po pilotażu. Pierwszy tydzień to głównie słuchanie i notowanie. Zmiany wprowadzamy na podstawie powtarzających się wzorców, a nie pojedynczej nieudanej rozmowy.',
      ],
    },
    {
      heading: 'Co wydłuża wdrożenie',
      paragraphs: [
        'Z naszego doświadczenia termin przesuwa się prawie zawsze z tych samych czterech powodów. Żaden nie ma nic wspólnego z tym, czy model językowy jest dobry.',
        'Pierwszy to dostęp do systemów. Agent ma sprawdzać wolne terminy w kalendarzu, więc potrzebujemy konta z odpowiednimi uprawnieniami. Ma odbierać telefony, więc trzeba ustawić przekierowanie u operatora albo w centrali. Brzmi jak godzina pracy i czasem tyle zajmuje. Bywa jednak, że jedyna osoba z dostępem do panelu centrali jest na urlopie, a firma zewnętrzna, która ją obsługuje, odpowiada na maile raz w tygodniu.',
        'Drugi to decyzje po stronie klienta. Kiedy agent ma przełączyć na człowieka? Czy może podać cenę usługi, czy tylko widełki? Co mówi, gdy dzwoni ktoś zdenerwowany? Tego nie rozstrzygniemy za firmę, a dopóki nie ma odpowiedzi, scenariusz stoi. Z pytaniem o moment przekazania do człowieka schodzi czasem dłużej niż z całą resztą.',
        'Trzeci to brak spisanej wiedzy. Agent odpowiada na podstawie bazy, którą dostanie. Jeśli obowiązujący cennik istnieje w trzech wersjach, ktoś najpierw musi ustalić, która jest właściwa. Wyciąganie wiedzy z maili i z głów pracowników to robota na tygodnie, nie na dni, i trzeba ją zrobić niezależnie od tego, kto wdraża.',
        'Czwarty to integracja z nietypowym systemem. Popularne kalendarze i CRM-y mają dobrze opisane sposoby podłączenia. Program pisany kiedyś na zamówienie, bez API, z danymi w arkuszu aktualizowanym ręcznie, to inna historia. Sprawdzamy to na bezpłatnej konsultacji i jeśli integracja będzie trudna, mówimy o tym przed wyceną, a nie w trzecim tygodniu.',
      ],
    },
    {
      heading: 'Co skraca wdrożenie',
      paragraphs: [
        'Większość tego, co skraca harmonogram, leży po stronie firmy. To dobra wiadomość, bo da się to zrobić jeszcze przed podpisaniem umowy.',
      ],
      bullets: [
        'Jedna osoba odpowiedzialna za projekt po Waszej stronie, z czasem w grafiku. Nie musi znać się na technologii. Musi znać proces i móc podejmować decyzje bez zwoływania zebrania.',
        'Lista najczęstszych pytań spisana przed startem. Wystarczy przejrzeć skrzynkę albo poprosić osobę odbierającą telefon o dziesięć tematów, które wracają codziennie.',
        'Aktualna oferta i cennik w jednym pliku, w jednej wersji.',
        'Dostępy przygotowane od razu: konto w kalendarzu, w CRM, kontakt do osoby, która zarządza telefonią.',
        'Wąski zakres na start. Jeden proces dopięty do końca idzie szybciej niż trzy naraz, a kolejne dokłada się potem na sprawdzonym agencie.',
      ],
    },
    {
      heading: 'Przykładowe harmonogramy',
      paragraphs: [
        'Poniżej trzy typowe projekty. Celowo nie rozpisujemy ich na dni, bo każdy wygląda trochę inaczej. Pokazujemy, gdzie leży większość czasu i w której części widełek zwykle się kończy.',
        'Prosty chatbot na stronę albo do jednego komunikatora. Odpowiada na pytania z bazy wiedzy, zbiera dane kontaktowe i przekazuje sprawę zespołowi. Bez integracji z systemami. To najkrótszy wariant i mieści się w dwóch do czterech tygodni. Prawie cały ten czas to praca nad treścią: zebranie odpowiedzi, ustalenie granic, testy na prawdziwych pytaniach. Kiedy firma ma porządne FAQ, bliżej dolnej granicy. Kiedy wiedzę trzeba dopiero spisać, bliżej górnej albo dłużej.',
        'Voicebot z kalendarzem. Odbiera telefony, sprawdza wolne terminy, zapisuje wizyty i przekazuje do człowieka to, czego nie obsłuży. Tu dochodzą trzy rzeczy, których chatbot nie ma: przekierowanie numeru, podłączenie kalendarza i wybór głosu. Przy jednym scenariuszu i popularnym kalendarzu to nadal mały zakres, czyli dwa do czterech tygodni, zwykle w górnej części. Gdy dochodzi centrala firmowa, kilka scenariuszy albo system rezerwacji, przechodzi to w większy projekt.',
        'Automatyzacja wieloetapowa. Agent nie tylko rozmawia, ale przeprowadza sprawę przez kilka kroków: odczytuje dokument, uzupełnia dane w systemie, pilnuje terminu, wysyła potwierdzenie. To jest wariant na miesiąc do trzech. Każdy krok wymaga osobnej integracji i osobnych testów, a do tego trzeba sprawdzić, co się dzieje, gdy jeden z nich się nie uda w połowie.',
      ],
    },
    {
      heading: 'Uruchomienie to nie jeden dzień',
      paragraphs: [
        'Jedna rzecz, o której mało kto myśli przy planowaniu. Moment, w którym agent jest gotowy, to nie moment, w którym przejmuje cały ruch. Przy voicebotach zaczynamy od połączeń po godzinach pracy, w weekendy i święta, bo tam nawet przeciętna rozmowa z automatem jest lepsza niż sygnał w słuchawce. Dopiero potem agent dostaje część ruchu w ciągu dnia.',
        'Między etapami zostawiamy co najmniej dwa tygodnie normalnego ruchu, żeby zobaczyć powtarzające się wzorce, a nie pojedyncze wpadki. To wydłuża całość, ale czeka się na dane, nie na programistów. Firma, która chciała mieć temat z głowy w dwa tygodnie, musi się z tym pogodzić. Sporo firm zresztą zatrzymuje się na drugim etapie i tak zostaje, i to nie jest porażka. Cały plan etapów, z listą rzeczy do sprawdzenia przed przełączeniem, opisujemy w lekcji Akademii Głosowej o uruchomieniu etapami.',
        'Druga rzecz to plan wycofania. Nasz voicebot siedzi na przekierowaniu numeru i nie zastępuje centrali, więc powrót do poprzedniego układu trwa minuty. Dzięki temu pilotaż nie jest ryzykiem dla infolinii, a tylko testem.',
      ],
    },
    {
      heading: 'A ile to kosztuje?',
      paragraphs: [
        'Krótko, bo osobno piszemy o tym w cenniku. Mały zakres, czyli jeden proces na jednym kanale, zaczyna się od 5 000 zł netto. Projekty z wieloma kanałami i integracjami wyceniamy indywidualnie. Po starcie dochodzi utrzymanie od 249 do 799 zł netto miesięcznie, zależnie od zakresu wsparcia. Czas i koszt idą w parze: to, co wydłuża harmonogram, zwykle podnosi też wycenę. Szczegóły i widełki dla każdego wariantu są na stronie cennika.',
      ],
    },
  ],
  howTo: {
    title: 'Etapy wdrożenia agenta AI po kolei',
    steps: [
      {
        name: 'Bezpłatna konsultacja i wycena',
        text: 'Ustalamy, jaki proces przejmie agent, jakie kanały i systemy wchodzą w grę i w jakim stanie jest baza wiedzy. Na tej podstawie dostajecie cenę i harmonogram, zanim cokolwiek podpiszecie.',
      },
      {
        name: 'Zebranie wiedzy i ustalenie granic',
        text: 'Spisujemy odpowiedzi na częste pytania, aktualną ofertę i reguły przekazania do człowieka. Po Waszej stronie potrzebna jest osoba, która zna proces i może decydować.',
      },
      {
        name: 'Integracje i konfiguracja',
        text: 'Podłączamy kalendarz, CRM, system rezerwacji albo centralę, jeśli są w zakresie. Przy voicebocie dobieramy głos. Tu najczęściej czeka się na dostępy.',
      },
      {
        name: 'Testy na próbnych rozmowach',
        text: 'Sprawdzamy agenta na pytaniach zadanych tak, jak zadają je klienci, także niewyraźnie i nie po kolei. Poprawiamy scenariusz, zanim agent dotknie prawdziwego ruchu.',
      },
      {
        name: 'Pilotaż na części ruchu',
        text: 'Agent przejmuje wąski kawałek, na przykład rozmowy po godzinach pracy. Pracownik przegląda odpowiedzi, a pierwszy tydzień służy głównie słuchaniu i notowaniu.',
      },
      {
        name: 'Poprawki i rozszerzanie zakresu',
        text: 'Wprowadzamy zmiany na podstawie powtarzających się wzorców i dopiero wtedy dokładamy kolejny kawałek ruchu, kanał albo proces. Agent przechodzi pod stałe utrzymanie.',
      },
    ],
  },
  faq: [
    {
      question: 'Ile trwa wdrożenie chatbota AI?',
      answer:
        'Prosty chatbot na jednym kanale, bez integracji z systemami firmowymi, mieści się w dwóch do czterech tygodni. Najwięcej czasu zajmuje przygotowanie bazy wiedzy. Jeśli firma ma uporządkowane FAQ i jedną wersję cennika, idzie szybciej.',
    },
    {
      question: 'Ile trwa wdrożenie voicebota?',
      answer:
        'Przy małym zakresie, czyli jednym scenariuszu rozmowy i podstawowej integracji, od dwóch do czterech tygodni od startu prac do momentu, gdy agent odbiera prawdziwe połączenia. Przy kilku scenariuszach, centrali firmowej i systemie rezerwacji planujemy od jednego do trzech miesięcy. Dużo zależy od tego, jak szybko dostaniemy dostęp do telefonii i kalendarza.',
    },
    {
      question: 'Czy da się wdrożyć agenta AI w tydzień?',
      answer:
        'Nie w naszym modelu. Najkrótsze projekty zamykamy w dwa do czterech tygodni, bo tyle trzeba na zebranie wiedzy, testy i pilotaż z człowiekiem, który przegląda odpowiedzi. Jeśli macie kogoś, kto chce skonfigurować prostego agenta samodzielnie, na naszej platformie ClawLabs agent startuje w około minutę, ale całą konfigurację robicie wtedy sami.',
    },
    {
      question: 'Co najczęściej opóźnia wdrożenie?',
      answer:
        'Czekanie na dostępy do systemów, decyzje po stronie firmy, na przykład kiedy agent ma oddać rozmowę człowiekowi, i wiedza, której nikt nie spisał. Rzadziej integracja z nietypowym systemem bez API. Technologia jest na tej liście na końcu.',
    },
    {
      question: 'Ile pracy po naszej stronie wymaga wdrożenie?',
      answer:
        'Najwięcej na początku i w czasie pilotażu. Trzeba zebrać dokumenty, odpowiedzieć na pytania o proces i przez kilka tygodni przeglądać odpowiedzi agenta. Nie potrzeba na to etatu, ale potrzebna jest konkretna osoba z czasem na to w grafiku.',
    },
    {
      question: 'Kiedy agent przejmuje cały ruch?',
      answer:
        'Nie od razu. Zaczynamy od części ruchu, przy voicebotach zwykle od połączeń po godzinach pracy, a między kolejnymi etapami zostawiamy co najmniej dwa tygodnie. Część firm zostaje przy układzie, w którym agent obsługuje noce, weekendy i kilka typów spraw w dzień, a resztę odbierają ludzie.',
    },
  ],
  related: [
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Jak wdrożyć AI w firmie', href: '/blog/jak-wdrozyc-ai-w-firmie' },
    { label: 'Akademia: uruchomienie voicebota etapami', href: '/akademia/uruchomienie-etapami' },
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'Chatbot AI dla firm', href: '/uslugi/chatbot-ai' },
    { label: 'Ile kosztuje voicebot', href: '/blog/ile-kosztuje-voicebot' },
  ],
  ctaHeading: 'Policzymy harmonogram dla Waszego procesu',
  ctaSub:
    'Na bezpłatnej konsultacji sprawdzimy zakres, systemy i stan bazy wiedzy. Po niej dostaniecie cenę i termin, a jeśli wdrożenie nie ma sensu, powiemy to wprost.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
