import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'AI w polskich firmach 2026: co naprawdę mówią raporty',
  description:
    'GUS podaje 17,8% firm z AI, PARP 23%, a EY bada tylko średnie i duże firmy. Skąd te różnice, co hamuje wdrożenia i co z tych danych wynika dla małej firmy.',
  alternates: { canonical: '/blog/ai-w-polskich-firmach-2026' },
  openGraph: {
    url: '/blog/ai-w-polskich-firmach-2026',
    title: 'AI w polskich firmach 2026: co naprawdę mówią raporty',
    description:
      'Zestawienie danych GUS, PARP, EY i PIE o sztucznej inteligencji w polskich firmach. Dlaczego liczby się rozjeżdżają i jak je czytać przed własnym projektem.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/ai-w-polskich-firmach-2026',
  title: 'AI w polskich firmach 2026: co naprawdę mówią raporty',
  description:
    'GUS podaje 17,8% firm z AI, PARP 23%, a EY bada tylko średnie i duże firmy. Skąd te różnice, co hamuje wdrożenia i co z tych danych wynika dla małej firmy.',
  datePublished: '2026-12-09',
  dateModified: '2026-12-24',
  sections: [
    {
      paragraphs: [
        'W 2026 roku ukazało się kilka dużych badań o tym, jak polskie firmy korzystają ze sztucznej inteligencji. Każde podaje inną liczbę. Według GUS z AI korzysta 17,8% przedsiębiorstw, według badania PARP i Uniwersytetu Jagiellońskiego 23%, a Polski Instytut Ekonomiczny jeszcze w 2025 roku pisał o przedziale od blisko 6 do 16%, zależnie od metody.',
        'Żadna z tych liczb nie jest zła. Odpowiadają po prostu na trochę inne pytania, zadane innym firmom. Poniżej zebraliśmy to, co da się sprawdzić u źródła, z nazwą raportu i rokiem przy każdej liczbie. Tam, gdzie raport czegoś nie podaje, piszemy to wprost, zamiast dopowiadać.',
        'Sami budujemy agentów AI dla firm, głównie voiceboty i chatboty, więc mamy w tym temacie swój interes. Tym bardziej zależało nam, żeby oddzielić dane od wrażeń.',
      ],
    },
    {
      heading: 'Ile polskich firm naprawdę korzysta z AI?',
      paragraphs: [
        'Najdłuższy szereg danych ma GUS. Według danych GUS za 2024 rok, które przywołuje PIE, z AI korzystało 5,9% polskich firm. Rok później 8,7%. W publikacji „Społeczeństwo informacyjne w Polsce w 2026 r.” GUS podaje już 17,8%, czyli odsetek wzrósł ponad dwukrotnie w ciągu roku.',
        'Badanie Bilansu Kapitału Ludzkiego, które PARP i Uniwersytet Jagielloński opublikowały w 2026, pokazuje wyższy wynik: 23% firm aktywnie korzysta z AI. Kolejne 11% planuje wdrożenie, 3% widzi w tej technologii szansę, 27% nie ma jeszcze zdania, a 37% nie widzi u siebie miejsca na AI.',
        'PIE w raporcie „AI w polskich przedsiębiorstwach” (wrzesień 2025) dorzuca jeszcze jedną informację, mniej optymistyczną. Aż 77% firm, które z AI nie korzystają, nie planuje tego robić, dopóki nie będzie to konieczne.',
        'Raport EY „Jak polskie firmy wdrażają AI?” (3. edycja, kwiecień 2026) nie podaje odsetka firm korzystających z AI w całej gospodarce. Pyta o coś innego: co się dzieje w średnich i dużych firmach, które już zaczęły. Do niego wrócimy niżej.',
      ],
    },
    {
      heading: 'Dlaczego raporty podają tak różne liczby?',
      paragraphs: [
        'Pierwszy powód to próba. GUS bada przedsiębiorstwa w ramach stałego, corocznego badania wykorzystania technologii informacyjno-komunikacyjnych. PARP i UJ przepytały 1822 pracodawców, ale z 12 branż, w których AI ma najwięcej zastosowań, i uzupełniły to analizą 25 par podobnych firm. EY pytał 497 średnich i dużych firm. Jeśli wybierasz branże, w których AI przydaje się najbardziej, albo tylko większe organizacje, wynik musi wyjść wyższy niż w przekroju całej gospodarki.',
        'Drugi powód to definicja. Czy firma „korzysta z AI”, kiedy księgowa sama z siebie wkleja maile do darmowego czatu? Czy dopiero wtedy, gdy narzędzie jest kupione i działa w konkretnym procesie? PIE zwraca uwagę, że inicjatywy często idą oddolnie, od młodszych pracowników używających bezpłatnych narzędzi, więc faktyczne użycie może być większe, niż widać w oficjalnych statystykach.',
        'Trzeci powód: wielkość firmy liczy się różnie w różnych badaniach. PIE zestawił to w jednym miejscu. Według danych PIE i Ministerstwa Rozwoju i Technologii z AI korzysta 11% dużych przedsiębiorstw, podczas gdy GUS dla dużych firm podawał 33%. Ta sama kategoria, trzykrotna różnica. W Miesięcznym Indeksie Koniunktury PIE wyszło z kolei 19% wśród średnich i 21% wśród dużych firm.',
        'No i czas. Narzędzia zmieniają się tak szybko, że badanie z wiosny i badanie z jesieni tego samego roku mogą mierzyć trochę inny świat. Skok GUS z 8,7% do 17,8% w rok dobrze to pokazuje.',
        'Kiedy więc trafiacie na nagłówek w rodzaju „X% firm używa AI”, warto sprawdzić trzy rzeczy, zanim się go zacytuje albo się nim przejmie:',
      ],
      bullets: [
        'Kogo pytano: wszystkie firmy, tylko większe, czy tylko branże, w których AI z założenia pasuje najlepiej.',
        'Co liczy się jako korzystanie: pojedynczy pracownik z darmowym czatem czy narzędzie wpięte w proces firmy.',
        'Kiedy zebrano odpowiedzi. Przy tym tempie zmian rok różnicy to dużo.',
      ],
    },
    {
      heading: 'Co mówi raport EY o firmach, które już zaczęły?',
      paragraphs: [
        'Raport EY jest najciekawszy dla firm, które mają za sobą pierwsze projekty, bo pyta o efekty. 53% badanych deklaruje niższe koszty działania, 52% lepszą jakość usług, a 49% wzrost przychodów. To deklaracje samych firm, nie pomiary, ale kierunek jest czytelny.',
        'Druga połowa tej historii jest mniej różowa. Według EY mniej więcej połowa firm nadal doświadcza rozczarowania albo niepełnego zwrotu z inwestycji. 28% utknęło z wieloma punktowymi narzędziami, które nie dają większych zysków. A 59% deklaruje formalną strategię lub roadmapę AI, co, jak zauważają autorzy, nie zawsze przekłada się na działanie.',
        'Najbardziej praktyczne zdanie w całym raporcie pada w komentarzu Piotra Ciepieli z EY: wprowadzenie AI do codziennej pracy zespołów to 90% wysiłku. Z naszych wdrożeń wynika to samo, choć nigdy nie liczyliśmy tego w procentach. Sam model to mała część roboty. Resztę zjada ustalenie, kto co robi, kiedy agent czegoś nie wie, i przekonanie ludzi, że to im pomaga, a nie ich sprawdza.',
        'Mimo rozczarowań firmy nie hamują. 77% badanych przez EY organizacji planuje zwiększyć nakłady na AI w ciągu najbliższych 18 miesięcy.',
      ],
    },
    {
      heading: 'Co najbardziej hamuje wdrożenia AI w firmach?',
      paragraphs: [
        'Tu raporty mówią podobnie, choć różnymi słowami. EY wskazuje na dane: tylko 9% firm ma kompletną infrastrukturę danych, a niespełna 40% dysponuje bazą informacji, na której da się zbudować coś własnego. Wśród konkretnych barier na czele jest bezpieczeństwo danych i cyberbezpieczeństwo (39%), dalej trudności technologiczne (34%) i brak dostępu do ekspertów (22%).',
        'PARP i UJ wymieniają obawy o bezpieczeństwo, wysokie koszty, brak lub niejasność przepisów, brak kompetencji i wiedzy oraz brak dopasowania narzędzi do potrzeb firmy. Widać tu też podział: firmy na początku drogi mówią głównie o pieniądzach i kompetencjach, bardziej dojrzałe o integracji systemów i zmianach w organizacji.',
        'PIE dokłada liczbę do kosztów. Co piąta firma, która nie korzysta z AI, podaje zbyt wysokie koszty jako główną przeszkodę. Wśród firm, które już z AI korzystają, ten odsetek jest prawie dwa razy niższy. Można to czytać tak, że koszt przestaje straszyć, kiedy ktoś zobaczy pierwszy projekt na żywo. Albo tak, że po AI sięgają po prostu firmy, które mają więcej pieniędzy. Raport tego nie rozstrzyga i my też nie będziemy.',
      ],
    },
    {
      heading: 'Do czego firmy używają AI najczęściej?',
      paragraphs: [
        'Według badania PARP i UJ AI trafia przede wszystkim do planowania i logistyki, obsługi klienta, sprzedaży, zarządzania ryzykiem oraz rozwoju produktów i usług. Autorzy podsumowują to tak, że większość firm poprawia istniejące procesy, zamiast budować na AI przewagę nad konkurencją.',
        'Najczęściej z AI korzystają firmy z branż IT i telekomunikacji, budowlanej, transportowej i finansowej oraz z produkcji pozostałych wyrobów. Częściej też duże i średnie firmy oraz te, które działają międzynarodowo. PIE widzi to samo od innej strony: firmy używające AI blisko 2,5 razy częściej obsługują klientów zagranicznych.',
        'PARP podzielił firmy na cztery grupy według gotowości. Ta klasyfikacja mówi więcej niż sam odsetek „korzysta albo nie”:',
      ],
      bullets: [
        'Tradycjonaliści, 46% firm. Widzą w AI raczej ryzyko niż szansę, mają słabą infrastrukturę IT i brak strategii cyfryzacji.',
        'Technologiczni nowicjusze, 36%. Eksperymentują, głównie po to, żeby coś szło szybciej, ale bez spójnego planu.',
        'Cyfrowi praktycy, 12%. Mają infrastrukturę i kompetencje, używają AI systemowo w analizie danych, automatyzacji i obsłudze klienta.',
        'Pionierzy innowacji, 6%. Traktują AI jako narzędzie strategiczne i częściej budują rzeczy pod własne potrzeby.',
      ],
    },
    {
      heading: 'Co z tego wynika dla małej lub średniej firmy?',
      paragraphs: [
        'Najpierw uczciwe zastrzeżenie. Większość tych badań słabo opisuje małe firmy. EY w ogóle ich nie pytał, PARP wybrał branże, w których AI pasuje najlepiej. Jeśli prowadzicie warsztat na dwanaście osób albo przychodnię z trzema rejestratorkami, te liczby mówią o Was mniej, niż sugerują nagłówki.',
        'Da się jednak z nich wyciągnąć kilka wniosków, które pasują także do mniejszej skali. Najważniejszy: rozczarowania z raportu EY biorą się zwykle z rozproszenia. Dużo pojedynczych narzędzi, nikt nie wie, co działa. Lepiej zacząć od jednego procesu, który boli najbardziej i powtarza się codziennie. Telefony, na które nikt nie zdąży odebrać. Te same pytania na czacie po kilkadziesiąt razy dziennie. Przepisywanie danych z dokumentów do systemu.',
        'Drugi wniosek to pomiar. Zanim cokolwiek uruchomicie, zapiszcie, jak jest teraz: ile połączeń ucieka, ile czasu idzie na jedną sprawę, ile to kosztuje w godzinach pracy. Bez tego za trzy miesiące nie będzie wiadomo, czy było warto, i dołączycie do tej połowy firm, która deklaruje niepełny zwrot. Do pierwszego szacunku możecie użyć naszego kalkulatora ROI, który liczy na danych o kosztach pracy w Polsce.',
        'Trzeci: dane i bezpieczeństwo, bo to bariera numer jeden w badaniu EY. W małej firmie zwykle nie chodzi o hurtownię danych, tylko o pytanie, skąd agent ma brać odpowiedzi i gdzie lądują rozmowy. Warto to ustalić przed startem, a nie po pierwszym incydencie.',
        'I czwarty, najmniej przyjemny. Jeśli to 90% wysiłku z komentarza EY jest choćby w połowie prawdą, to najwięcej pracy będzie po Waszej stronie: kto przejmuje sprawy od agenta, kto poprawia jego odpowiedzi, kto patrzy w statystyki. U nas mniejsze projekty trwają zwykle od 2 do 4 tygodni, a wdrożenie zaczyna się od 5 000 zł netto, ale ani termin, ani cena nie załatwią tej części za Was.',
      ],
    },
    {
      heading: 'Czego te raporty nie mówią',
      paragraphs: [
        'Żaden z nich nie powie Wam, czy AI opłaci się akurat w Waszej firmie. Deklaracje o niższych kosztach w raporcie EY to odpowiedzi ankietowe, nie audyt. Dane GUS mówią, ile firm korzysta, ale nie jak dobrze. A badanie PARP jest robione na branżach wybranych pod kątem AI, więc nie da się z niego wprost przeliczyć sytuacji całego rynku.',
        'Nie wiemy też, ile z tych 17,8% czy 23% to firmy, w których działa jedno narzędzie w jednym dziale, a ile takie, gdzie AI zmieniło sposób pracy. Raporty sugerują, że tych pierwszych jest dużo więcej, ale dokładnych proporcji nie podają. Segmenty PARP dają tu najlepsze przybliżenie: praktyków i pionierów jest razem 18%.',
        'Wniosek z tego wszystkiego jest dość nudny, ale chyba najbardziej użyteczny. Nie trzeba gonić średniej z raportów. Wystarczy wybrać jedną rzecz, zmierzyć ją przed i po, i na tej podstawie zdecydować o następnym kroku.',
      ],
    },
  ],
  howTo: {
    title: 'Jak zacząć od jednego procesu',
    steps: [
      {
        name: 'Wybierz proces, który powtarza się codziennie',
        text: 'Najlepiej taki, w którym te same pytania albo czynności wracają dziesiątki razy dziennie: telefony z pytaniem o godziny otwarcia, status zamówienia, umawianie wizyt, przepisywanie faktur.',
      },
      {
        name: 'Zmierz, jak jest teraz',
        text: 'Policz przez tydzień albo dwa: ile spraw wpływa, ile z nich zostaje bez odpowiedzi, ile czasu zajmuje jedna. To będzie punkt odniesienia, bez którego nie ocenicie efektu.',
      },
      {
        name: 'Ustal, skąd agent bierze wiedzę i gdzie trafiają dane',
        text: 'Cennik, regulamin, grafik, baza zamówień. I osobno: gdzie są przechowywane rozmowy i kto ma do nich dostęp. Bezpieczeństwo danych to najczęściej wskazywana bariera w raporcie EY z 2026 roku.',
      },
      {
        name: 'Zdecyduj, kto przejmuje sprawy od agenta',
        text: 'Agent nie wie wszystkiego. Musi być jasne, do kogo trafia sprawa, której nie rozwiąże, i kto raz w tygodniu przegląda rozmowy, żeby poprawić odpowiedzi.',
      },
      {
        name: 'Porównaj wyniki po kilku tygodniach',
        text: 'Te same liczby co na początku. Dopiero na ich podstawie warto decydować, czy rozszerzać projekt na kolejny proces.',
      },
    ],
  },
  faq: [
    {
      question: 'Ile polskich firm korzysta z AI w 2026 roku?',
      answer:
        'Według GUS („Społeczeństwo informacyjne w Polsce w 2026 r.”) 17,8% przedsiębiorstw, wobec 8,7% rok wcześniej. Badanie PARP i UJ z 2026 roku podaje 23%, ale objęło 12 branż, w których AI ma najwięcej zastosowań, więc wynik jest wyższy niż w przekroju całej gospodarki.',
    },
    {
      question: 'Dlaczego GUS, PARP i EY podają różne liczby?',
      answer:
        'Bo pytają różne firmy i różnie definiują korzystanie z AI. GUS bada przekrój przedsiębiorstw, PARP wybrane branże, a EY wyłącznie 497 średnich i dużych firm. Do tego jedno badanie liczy pracownika z darmowym czatem, a inne tylko narzędzie działające w procesie firmy.',
    },
    {
      question: 'Co najczęściej powstrzymuje firmy przed wdrożeniem AI?',
      answer:
        'W raporcie EY z 2026 roku najczęściej wskazywane jest bezpieczeństwo danych i cyberbezpieczeństwo (39%), potem trudności technologiczne (34%) i brak ekspertów (22%). PARP wymienia też koszty, niejasne przepisy i brak kompetencji. Według PIE co piąta firma bez AI za główną przeszkodę uważa zbyt wysokie koszty.',
    },
    {
      question: 'Czy firmom, które wdrożyły AI, to się opłaca?',
      answer:
        'Według EY 53% badanych firm deklaruje niższe koszty, 52% lepszą jakość usług, a 49% wzrost przychodów. Jednocześnie mniej więcej połowa mówi o rozczarowaniu albo niepełnym zwrocie z inwestycji. Różnicę robi zwykle to, czy projekt ma jasno zmierzony punkt wyjścia.',
    },
    {
      question: 'Czy te raporty dotyczą małych firm?',
      answer:
        'Tylko częściowo. EY badał średnie i duże firmy, PARP branże dobrane pod kątem AI. Dane PIE i MRiT pokazują, że z AI korzysta nawet 16% mikrofirm i 15% małych firm, ale to szacunek z jednego źródła. Dla małej firmy więcej powie pomiar własnego procesu niż średnia z raportu.',
    },
  ],
  related: [
    { label: 'Jak wdrożyć AI w firmie krok po kroku', href: '/blog/jak-wdrozyc-ai-w-firmie' },
    { label: 'Kalkulator ROI', href: '/kalkulator' },
    { label: 'Ile kosztuje wdrożenie AI', href: '/cennik' },
    { label: 'Nasze usługi', href: '/uslugi' },
    { label: 'AI Act a chatboty: co obowiązuje od 2 sierpnia 2026', href: '/blog/ai-act-chatboty-obowiazki' },
    { label: 'RODO a chatbot i voicebot', href: '/blog/rodo-a-chatbot-i-voicebot' },
  ],
  sources: [
    { label: 'GUS, Społeczeństwo informacyjne w Polsce w 2026 r.', href: 'https://stat.gov.pl/obszary-tematyczne/nauka-i-technika-spoleczenstwo-informacyjne/spoleczenstwo-informacyjne/spoleczenstwo-informacyjne-w-polsce-w-2026-r-,1,20.html' },
    { label: 'CRN, porównanie danych GUS za 2025 i 2026 rok', href: 'https://crn.pl/aktualnosci/dwukrotnie-wiecej-polskich-firm-korzysta-z-ai-niz-w-2025-r/' },
    { label: 'PARP i Uniwersytet Jagielloński, Sztuczna inteligencja w firmach, raport BKL 2026', href: 'https://www.parp.gov.pl/component/publications/publication/sztuczna-inteligencja-w-firmach-gotowosc-do-adopcji-kompetencje-i-potrzeby-raport-z-badan-bkl' },
    { label: 'PIE, AI w polskich przedsiębiorstwach, wrzesień 2025 (PDF)', href: 'https://pie.net.pl/wp-content/uploads/2025/09/PointP-5-2025_AI-w-Firmach.pdf' },
    { label: 'EY, Jak polskie firmy wdrażają AI?, 3. edycja, kwiecień 2026', href: 'https://www.ey.com/pl_pl/insights/ai/raport-ey-jak-polskie-firmy-wdrazaja-ai-gc-fy26' },
  ],
  ctaHeading: 'Od którego procesu zacząć u Was?',
  ctaSub:
    'Opiszcie nam jedną rzecz, która zjada najwięcej czasu w obsłudze klientów albo w papierach. Na bezpłatnej konsultacji powiemy, czy agent AI ma tam sens, a jeśli nie ma, też to usłyszycie.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
