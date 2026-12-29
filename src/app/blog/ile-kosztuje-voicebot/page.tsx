import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'Ile kosztuje voicebot? Cennik agenta głosowego 2026',
  description:
    'Voicebot u nas: wdrożenie od 5 000 zł netto, potem 249–799 zł miesięcznie plus minuty. Do tego cenniki czterech dostawców i rachunek dla 300 rozmów.',
  alternates: { canonical: '/blog/ile-kosztuje-voicebot' },
  openGraph: {
    url: '/blog/ile-kosztuje-voicebot',
    title: 'Ile kosztuje voicebot? Cennik agenta głosowego 2026',
    description:
      'Voicebot u nas: wdrożenie od 5 000 zł netto, potem 249–799 zł miesięcznie plus minuty. Do tego cenniki czterech dostawców i rachunek dla 300 rozmów.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/ile-kosztuje-voicebot',
  title: 'Ile kosztuje voicebot? Cennik agenta głosowego 2026',
  description:
    'Voicebot u nas: wdrożenie od 5 000 zł netto, potem 249–799 zł miesięcznie plus minuty. Do tego cenniki czterech dostawców i rachunek dla 300 rozmów.',
  datePublished: '2026-07-26',
  dateModified: '2026-12-25',
  sections: [
    {
      paragraphs: [
        'Krótka odpowiedź: wdrożenie voicebota zaczyna się u nas od 5 000 zł netto za jeden proces na jednym numerze i trwa od dwóch do czterech tygodni. Po starcie dochodzi utrzymanie od 249 do 799 zł netto miesięcznie oraz koszt telefonii i minut rozmów, który rośnie razem z liczbą połączeń. Większe projekty z integracjami wyceniamy indywidualnie.',
        'Pytanie „ile kosztuje voicebot" pada zwykle w pierwszych trzech minutach rozmowy. Czasem zanim w ogóle ustalimy, co ten voicebot miałby właściwie robić. To zrozumiałe. Zanim ktokolwiek zacznie się zastanawiać nad scenariuszami rozmów, chce wiedzieć, czy w ogóle mieści się w budżecie.',
        'Problem polega na tym, że uczciwa odpowiedź brzmi „zależy", a to nikomu nie pomaga. Więc rozbijemy tę cenę na części. To nie jedna liczba, tylko kilka osobnych strumieni: jednorazowe wdrożenie, miesięczne utrzymanie, integracje liczone zależnie od zakresu i koszty zmienne, czyli telefonia razem z czasem rozmów. Ten ostatni najczęściej znika z ofert konkurencji. A potrafi zaskoczyć po pierwszym pełnym miesiącu pracy agenta.',
        'Poniżej pokazujemy nasze widełki wprost i tłumaczymy, co je przesuwa w górę. Piszemy też, czego agent głosowy nie zrobi i kiedy jego koszt się nie zwróci. Bo nie zawsze się zwraca, a lepiej usłyszeć to przed wdrożeniem niż po nim.',
      ],
    },
    {
      heading: 'Ile kosztuje voicebot u różnych dostawców',
      paragraphs: [
        'Na polskim rynku najczęściej spotkasz dwa sposoby sprzedaży. Pierwszy to gotowe narzędzie w abonamencie: zakładasz konto, wpisujesz wiedzę o firmie i sam ustawiasz agenta. Drugi to wdrożenie, w którym ktoś pisze scenariusze, podpina systemy i testuje rozmowy, a Ty płacisz raz za start i co miesiąc za opiekę.',
        'Zebraliśmy ceny ze stron czterech dostawców, którzy publikują je wprost. Obok nasze.',
      ],
      table: {
        opis: 'Cenniki voicebotów w Polsce, ceny netto przy płatności co miesiąc, stan na 25 grudnia 2026',
        kolumny: ['Dostawca', 'Start', 'Miesięcznie', 'Minuty w cenie', 'Kolejna minuta'],
        wiersze: [
          ['Heyheyo', 'bez opłaty', '299 / 399 / 599 zł', '300 / 1 000 / 2 000', '0,69 / 0,49 / 0,39 zł'],
          ['fonio', 'bez podanej opłaty', '479 / 1 439 zł', '1 000 / 3 600', 'pakiety: 60 zł za 100 minut'],
          ['Daktela', 'samodzielne wdrożenie', '870 / 2 600 / 4 400 zł', '200 / 2 500 / 5 000', 'limit / 1 zł / 0,90 zł'],
          ['odbierze.ai', '2 990 zł / od 4 990 zł', '990 / 1 990 zł', '500 / 1 500', '1,09 / 0,99 zł'],
          ['Infinity Tech', 'od 5 000 zł', '249 / 499 / 799 zł', 'rozliczane osobno', 'według dostawcy, pokazujemy w wycenie'],
        ],
        przypis: 'Pakiety różnią się zakresem, więc sama cena nie wystarczy do wyboru. Dostawcy zmieniają cenniki, dlatego przed decyzją sprawdź aktualne stawki na ich stronach. Linki są na końcu artykułu.',
      },
    },
    {
      paragraphs: [
        'Widać z tego rzecz niewygodną dla nas: na sam start abonament jest tańszy. Jeśli agent ma podawać godziny otwarcia i spisywać numer do oddzwonienia, gotowe narzędzie za 300 czy 400 zł prawdopodobnie wystarczy i nie ma sensu płacić za wdrożenie.',
        'Wdrożenie ma sens wtedy, gdy agent musi sprawdzić coś w Twoim systemie, prowadzić rozmowę według Twoich zasad albo gdy nikt w firmie nie ma czasu tego ustawiać i poprawiać. Wtedy płacisz za pracę, której abonament nie obejmuje.',
      ],
    },
    {
      heading: 'Przykład: ile wychodzi za 300 rozmów miesięcznie',
      paragraphs: [
        'Weźmy firmę, która chce oddać agentowi 300 telefonów miesięcznie, średnio po dwie minuty. To 600 minut. Podstawiamy stawki z tabeli i liczymy cały pierwszy rok.',
      ],
      table: {
        opis: '600 minut rozmów miesięcznie, kwoty netto',
        kolumny: ['Wariant', 'Start', 'Miesięcznie', 'Pierwszy rok'],
        wiersze: [
          ['Heyheyo Business', '0 zł', '399 zł', '4 788 zł'],
          ['fonio Indywidualny', '0 zł', '479 zł', '5 748 zł'],
          ['odbierze.ai START', '2 990 zł', '1 099 zł (990 zł + 100 minut po 1,09 zł)', '16 178 zł'],
          ['Infinity Tech, pakiet Starter', '5 000 zł', '249 zł + minuty', '7 988 zł + minuty'],
        ],
        przypis: 'Dla fonio przyjęliśmy, że nie ma opłaty startowej, bo cennik jej nie wymienia. Nasza kwota to najmniejszy zakres: jeden proces na jednym numerze.',
      },
    },
    {
      paragraphs: [
        'Ile to są te nasze „minuty”? Głos budujemy na ElevenLabs, a tam minuta rozmowy ponad pulę planu kosztuje 0,08 dolara. Przy 600 minutach daje to 48 dolarów miesięcznie. Do tego dochodzi model językowy i operator telefonii, oba rozliczane osobno. Dokładną kwotę dla Twojego ruchu dostajesz w wycenie.',
        'Masz inną liczbę rozmów? Podstaw swoje dane.',
      ],
      link: { label: 'Kalkulator miesięcznego kosztu voicebota', href: '/kalkulator-kosztu-voicebota' },
    },
    {
      heading: 'Z czego składa się cena voicebota',
      paragraphs: [
        'Voicebot to nie jest pudełko, które się kupuje i włącza. To kilka warstw, z których każda ma własny model rozliczania. Jeśli ktoś podaje jedną kwotę bez rozbicia, prawie na pewno pominął tę zmienną. Czyli tę, która rośnie razem z liczbą rozmów.',
      ],
      bullets: [
        'Wdrożenie płacisz raz. Rozpisanie scenariuszy rozmowy, zbudowanie bazy wiedzy, konfiguracja i strojenie głosu, podpięcie agenta pod telefonię, testy na realnych połączeniach i szkolenie zespołu. To największa pozycja na starcie.',
        'Utrzymanie płacisz co miesiąc. Monitoring działania, poprawki scenariuszy po pierwszych tygodniach ruchu, aktualizacja bazy wiedzy, gdy zmienia się oferta lub cennik, reakcja na zgłoszenia.',
        'Telefonia i minuty rozmów idą osobno i rosną razem z ruchem. Numer telefoniczny, abonament u operatora oraz przetwarzanie rozmowy rozliczane za czas jej trwania. Ta pozycja jest po stronie klienta i wracamy do niej za chwilę osobno.',
        'Integracje wyceniamy zależnie od zakresu. Kalendarz, system rezerwacji, CRM, baza zamówień, przekazanie rozmowy do konkretnego pracownika. Każdy system, do którego agent ma sięgnąć, to osobna praca i osobne testy.',
      ],
    },
    {
      heading: 'Kto płaci za telefonię i minuty rozmów',
      paragraphs: [
        'To jest ta część, o której chcemy napisać najbardziej wprost, bo najczęściej bywa przemilczana. Agent głosowy musi mieć numer, pod który dzwonią klienci, i łącze, przez które te połączenia przechodzą. Numer i minuty kupujesz u operatora telefonii, nie u nas. Możemy pomóc wybrać operatora i wszystko podpiąć, ale rachunek za połączenia przychodzi od niego i to on ustala stawki.',
        'Rekomendujemy zwykle, żeby konto u operatora było założone na Waszą firmę. Dzięki temu widzicie rachunek co do minuty, możecie w każdej chwili zmienić dostawcę i nie płacicie nikomu marży za pośrednictwo w odsprzedaży minut. Wadą jest jedna faktura więcej w księgowości. Zaletą jest pełna kontrola nad kosztem, który rośnie razem z liczbą rozmów.',
        'Do minut telefonicznych dochodzi drugi koszt liczony od czasu rozmowy: przetwarzanie mowy i praca modelu językowego. Krótka, konkretna rozmowa kosztuje ułamek tego, co pięciominutowa dyskusja. Nie obiecujemy tu jednej stawki za minutę, bo zależy od dostawcy, modelu, wolumenu i długości rozmów w Waszej branży. Podajemy ją zawsze w wycenie, razem z symulacją miesięcznego rachunku przy Waszym realnym ruchu.',
        'Liczy się więc długość rozmów, nie sama ich liczba. Agent, który w trzydzieści sekund poda godzinę odjazdu, jest tani w utrzymaniu. Agent prowadzący czterominutową rozmowę kwalifikacyjną z każdym leadem kosztuje wyraźnie więcej, choć nadal zwykle mniej niż etat.',
        'Najtrudniej oszacować właśnie tę średnią długość rozmowy. Klienci na spotkaniu mówią zwykle „to trwa pół minuty", a z pierwszych nagrań wychodzi minuta czterdzieści. Trudno to przewidzieć z góry, więc symulację kosztu robimy zawsze widełkowo i po miesiącu wracamy do niej z prawdziwymi danymi.',
      ],
    },
    {
      heading: 'Ile kosztuje agent głosowy u nas',
      paragraphs: [
        'Wdrożenie voicebota zaczyna się u nas od 5 000 zł netto. W tym zakresie mieści się agent obsługujący jeden dobrze zdefiniowany proces na jednym numerze: odbieranie połączeń, odpowiadanie na powtarzalne pytania z Waszej bazy wiedzy, przekazanie trudniejszej sprawy do człowieka. Większe projekty (wiele numerów, kilka scenariuszy, integracje z systemami) wyceniamy indywidualnie, po bezpłatnym audycie.',
        'Utrzymanie to trzy pakiety: Starter 249 zł netto miesięcznie, Standard 499 zł netto i Premium 799 zł netto. Starter to monitoring i drobne poprawki. Standard dokłada szybszy czas reakcji oraz regularne zmiany w scenariuszach. Premium to wsparcie non-stop i priorytetowa obsługa zgłoszeń. Przy agencie pracującym całą dobę zwykle właśnie ten pakiet ma sens, bo awaria o drugiej w nocy nie może czekać do poniedziałku.',
        'Czas realizacji. Mniejsze wdrożenie zamykamy w 2 do 4 tygodni, większe w miesiąc do trzech. Pierwsza konsultacja i audyt procesów są bezpłatne i to na nich pada konkretna kwota, nie wcześniej. Wszystkie podane ceny są netto i nie obejmują opisanego wyżej rachunku od operatora telefonii.',
        'Jeśli chcesz najpierw usłyszeć, o czym w ogóle mówimy, mamy publiczne dema. Pod adresem asystenciglosowi.xyz stoi pięciu asystentów branżowych: transport, medycyna, nieruchomości, usługi i administracja. Z kolei pks-gryfice-demo.vercel.app to agent podający rozkłady jazdy na podstawie publicznych danych rozkładowych: sześć przystanków, 276 odjazdów, z podaniem źródła. Zaznaczamy wprost: przewoźnik nie jest naszym klientem. To nasze własne demo zbudowane na ich publicznie dostępnych danych.',
      ],
    },
    {
      heading: 'Co podbija cenę voicebota',
      paragraphs: [
        'Różnica między wdrożeniem za 5 000 zł a wyceną kilkukrotnie wyższą rzadko bierze się z „lepszego głosu". Bierze się z liczby rzeczy, które agent musi umieć zrobić, i z liczby systemów, do których musi sięgnąć.',
      ],
      bullets: [
        'Liczba scenariuszy. Agent odpowiadający na pytania o godziny otwarcia to jeden scenariusz. Agent, który umawia wizytę, przekłada ją, odwołuje i jeszcze przyjmuje reklamację, to cztery osobne ścieżki, każda z własnymi wyjątkami i każda do przetestowania.',
        'Integracje z systemami, czyli kalendarz, rezerwacje, CRM albo baza zamówień. Im starszy i mniej otwarty system, tym więcej pracy. Zdarza się, że integracja kosztuje więcej niż sam agent, bo trzeba obejść brak sensownego API. Tego akurat nie lubimy robić i mówimy o tym na wycenie.',
        'Wiele numerów i oddziałów. Inny scenariusz dla centrali, inny dla oddziału, inne godziny pracy, inne osoby do przełączenia rozmowy. Każdy numer to osobna konfiguracja i osobna runda testów.',
        'Rozmowy wychodzące. Agent, który sam dzwoni (przypomnienia o wizycie, potwierdzenia, odzyskiwanie porzuconych zapytań), wymaga dodatkowej zgodności prawnej i ostrożniejszego strojenia niż agent tylko odbierający.',
        'Stan bazy wiedzy. Uporządkowane FAQ i procedury skracają wdrożenie. Wiedza rozproszona po mailach i w głowach trzech pracowników najpierw musi zostać zebrana, a to jest praca, którą ktoś musi wykonać i opłacić.',
      ],
    },
    {
      heading: 'Czego agent głosowy nie zrobi',
      paragraphs: [
        'Ta część rzadko trafia do ofert, a decyduje o tym, czy wdrożenie kogokolwiek ucieszy. Agent dobrze zamyka rozmowy krótkie i powtarzalne. Poda godziny otwarcia i dojazd, sprawdzi wolny termin i go zarezerwuje, przyjmie zgłoszenie i przekaże je dalej, potwierdzi wizytę, powie, na jakim etapie jest sprawa. Odbierze przy tym kilka połączeń jednocześnie, ile dokładnie zależy od konfiguracji u operatora, i o drugiej w nocy pracuje tak samo jak w piątek po południu. Tyle po stronie plusów.',
        'Czego nie zrobi:',
      ],
      bullets: [
        'Nie poradzi sobie z rozmową, w której nie wiadomo, o co chodzi. Ktoś, kto zaczyna od „dzwonię w sprawie tego, co ostatnio", potrzebuje człowieka pamiętającego kontekst spoza systemu.',
        'Nie zrozumie wszystkiego przy hałasie. Rozmowa z ulicy, z auta albo z hali produkcyjnej to gorsze rozpoznanie mowy i więcej dopytywania. Dotyczy to każdej technologii mowy, nie tylko naszej.',
        'Nazwiska, adresy i numery bywają problemem. Nietypowe nazwisko podane szybko trzeba potwierdzić, czasem przeliterować. Da się to obejść w scenariuszu, ale wydłuża rozmowę, a długość rozmowy to koszt.',
        'Nie przejmie sytuacji, w której trzeba komuś powiedzieć rzecz trudną albo świadomie odejść od procedury. Agent ma tam rozpoznać ton i przełączyć na człowieka, nie negocjować.',
      ],
    },
    {
      paragraphs: [
        'Zdanie, które powtarzamy na każdej konsultacji: dobry agent głosowy to taki, który wie, kiedy przestać. Scenariusz ma opisaną ścieżkę wyjścia do człowieka, a jeśli po dwóch próbach agent nadal nie rozumie rozmówcy, przełącza rozmowę zamiast dopytywać po raz trzeci. Nic tak nie psuje wrażenia jak automat, który się nie poddaje.',
      ],
    },
    {
      heading: 'Co przygotować przed wdrożeniem',
      paragraphs: [
        'Wycena idzie szybciej, a wdrożenie taniej, jeśli te rzeczy są gotowe przed startem. Zwykle to nie technologia opóźnia uruchomienie, tylko czekanie na materiały.',
      ],
      bullets: [
        'Nagrania albo notatki z prawdziwych rozmów. Kilkadziesiąt sztuk wystarczy, żeby zobaczyć, o co klienci pytają naprawdę i jakimi słowami. Bez tego piszemy scenariusz na wyczucie.',
        'Kto dziś odbiera telefon, w jakich godzinach i co robi z rozmową po jej zakończeniu. Ta ostatnia część zwykle okazuje się najdłuższa.',
        'Dostęp do kalendarza albo systemu rezerwacji, do którego agent ma zapisywać, oraz zgodę jego dostawcy na integrację.',
        'Listę spraw, których agent nie ma ruszać, i numer albo osobę, do której ma je przekazać.',
        'Aktualny cennik i zasady, spisane w jednym miejscu i zatwierdzone przez jedną osobę.',
        'Decyzję o numerze. Nowy czy przekierowanie istniejącego, całą dobę czy tylko poza godzinami pracy biura.',
      ],
    },
    {
      heading: 'Kiedy voicebot się nie opłaca',
      paragraphs: [
        'Teraz część, której nie znajdziecie w typowej ofercie. Voicebot bywa złą inwestycją. Lepiej to wiedzieć na etapie konsultacji, kiedy kosztuje to tylko godzinę rozmowy.',
        'Mały wolumen. Jeśli telefon dzwoni kilka razy dziennie i nikt w firmie nie ma z tym problemu, agent nie ma czego przejąć. Koszt wdrożenia i utrzymania rozłoży się wtedy na kilkadziesiąt rozmów miesięcznie, a oszczędność czasu zniknie w szumie. Przy takim ruchu tańsze i skuteczniejsze bywa zwykłe przekierowanie na komórkę albo prosty formularz na stronie.',
        'Rozmowy, które nie są powtarzalne. Jeśli każde połączenie to negocjacja, ustalanie nietypowych warunków albo rozmowa wymagająca wyczucia, agent nie ma tam czego automatyzować. Odsieje najwyżej kilka pytań o adres i godziny otwarcia. Za mało, żeby uzasadnić wdrożenie.',
        'Firma bez uporządkowanej wiedzy. Agent odpowiada tylko tym, czego go nauczymy. Jeśli w środku nie ma zgody co do tego, jak brzmi aktualny cennik i jaka jest procedura reklamacji, voicebot wyciągnie te sprzeczności na wierzch i powie klientowi rzecz nieaktualną. Najpierw porządek, potem automatyzacja.',
        'Silna sezonowość przy niskiej średniej. Jeśli szczyt trwa sześć tygodni w roku, a przez pozostałe dziesięć miesięcy telefon milczy, roczny koszt utrzymania trzeba porównać z kosztem sezonowego wsparcia. Czasem wychodzi na korzyść agenta, czasem nie. To trzeba policzyć, a nie założyć.',
        'Jest jeszcze przypadek graniczny, który nie przekreśla wdrożenia, tylko zmienia jego zakres. Jeśli klienci dzwonią głównie po to, żeby usłyszeć konkretną osobę, bo tak wygląda ich relacja z firmą, agent ma sens wyłącznie poza godzinami pracy tej osoby. W dzień odbiera człowiek, wieczorem i w weekend agent. Sporo firm tak właśnie zaczyna i to zwykle najtańszy wariant startu.',
      ],
    },
    {
      heading: 'Jak policzyć, czy agent głosowy się zwróci',
      paragraphs: [
        'Rachunek jest prostszy, niż się wydaje, i da się go zrobić na kartce w kwadrans. Potrzebujesz czterech liczb. Ile połączeń miesięcznie odbiera dziś zespół. Ile z nich to sprawy powtarzalne, które agent faktycznie zamknie bez człowieka. Ile minut zajmuje przeciętna taka rozmowa razem z tym, co pracownik robi po niej: wpisaniem czegoś do systemu, oddzwonieniem, wysłaniem potwierdzenia. I ile kosztuje godzina pracy tej osoby razem z narzutami.',
        'Do tego dochodzi druga strona rachunku, o której łatwo zapomnieć: połączenia nieodebrane. Ile telefonów dziennie wpada po godzinach, w przerwie obiadowej i w szczycie, kiedy wszystkie linie są zajęte. Jeśli choćby część z nich to potencjalni klienci, dobrze wiedzieć, ile wart jest jeden taki klient. W wielu firmach usługowych to właśnie ta pozycja, a nie oszczędność czasu, decyduje o zwrocie z inwestycji.',
        'Wstępny szacunek zrobisz sam w naszym kalkulatorze pod adresem /kalkulator. Wpisujesz liczbę godzin i stawki, a on pokazuje, po jakim czasie wdrożenie się spina. To jest szacunek, nie wyrocznia: opiera się na Twoich założeniach i tyle jest wart, ile one. Na bezpłatnej konsultacji przechodzimy przez ten sam rachunek na realnych danych, razem z symulacją kosztu minut. Jeśli wynik wychodzi na nie, mówimy to wprost.',
      ],
    },
  ],
  faq: [
    {
      question: 'Czy przy voicebocie płacę osobno za minuty rozmów?',
      answer:
        'Tak, i mówimy o tym od razu. Numer telefoniczny oraz minuty połączeń kupujesz u operatora telefonii, a nie u nas. Rachunek przychodzi od niego i on ustala stawki. Do tego dochodzi przetwarzanie rozmowy rozliczane od czasu jej trwania. W wycenie pokazujemy symulację miesięcznego kosztu przy Waszym realnym ruchu, żeby nie było niespodzianek po pierwszym miesiącu.',
    },
    {
      question: 'Ile kosztuje utrzymanie agenta głosowego?',
      answer:
        'Mamy trzy pakiety: Starter 249 zł netto miesięcznie, Standard 499 zł netto i Premium 799 zł netto. Starter to monitoring i drobne poprawki, Standard dokłada szybszy czas reakcji i regularne zmiany w scenariuszach, Premium to wsparcie non-stop z priorytetową obsługą zgłoszeń. Przy agencie odbierającym telefony całą dobę zwykle rekomendujemy Standard lub Premium.',
    },
    {
      question: 'Czy da się zacząć od pilotażu zamiast pełnego wdrożenia?',
      answer:
        'Tak i zwykle właśnie tak zaczynamy. Wybieramy jeden proces, który dziś boli najbardziej, najczęściej nieodebrane telefony po godzinach, i uruchamiamy agenta w tym jednym zakresie. Mniejsze wdrożenie trwa od 2 do 4 tygodni i zaczyna się od 5 000 zł netto. Dopiero gdy pilotaż sprawdzi się na realnych rozmowach, dokładamy kolejne scenariusze i integracje.',
    },
    {
      question: 'Nasi klienci nie znoszą rozmów z automatem. Co wtedy?',
      answer:
        'Nie znoszą automatów, które każą wciskać jedynkę i nie rozumieją słów. Agent głosowy działa inaczej, ale nie ma sensu udawać, że nikt się nie zniechęci. Część osób poprosi o człowieka i to jest w porządku. Dlatego w powitaniu mówimy wprost, że rozmówca rozmawia z asystentem AI, a wyjście do człowieka jest dostępne od pierwszej sekundy, po jednym zdaniu, a nie po trzech poziomach menu. Sensem wdrożenia jest odebranie tych połączeń, które dziś nie są odbierane w ogóle.',
    },
    {
      question: 'Czy agent poradzi sobie z polską mową?',
      answer:
        'Po polsku brzmi naturalnie, głos budujemy na ElevenLabs. Trudniej robi się przy hałasie w tle, przy bardzo szybkim mówieniu i przy nietypowych nazwiskach albo adresach, które trzeba potwierdzić lub przeliterować. To ograniczenie każdej technologii mowy, nie tylko naszej. Sprawdzamy je na Waszych realnych rozmowach jeszcze przed uruchomieniem, a scenariusz piszemy tak, żeby po dwóch nieudanych próbach agent przełączał na człowieka zamiast dopytywać dalej.',
    },
    {
      question: 'Co z numerem telefonu, trzeba brać nowy?',
      answer:
        'Nie zawsze. Można podpiąć agenta pod nowy numer albo przekierować na niego istniejący, w całości lub tylko poza godzinami pracy biura. Sporo firm zaczyna od drugiego wariantu: w dzień odbiera człowiek, wieczorem i w weekend agent. Wybór zależy od Waszego operatora i obecnej konfiguracji telefonii. Sprawdzamy to na audycie przed wyceną.',
    },
    {
      question: 'Co z RODO przy nagrywaniu rozmów z agentem?',
      answer:
        'Dane przetwarzamy na serwerach w Polsce i Unii Europejskiej, zgodnie z RODO. Rozmówca musi zostać poinformowany, że rozmawia z asystentem AI, oraz o nagrywaniu i celu przetwarzania. Wpisujemy to w scenariusz powitania. Zakres zbieranych danych, czas przechowywania i podstawę prawną ustalamy razem przed uruchomieniem agenta.',
    },
  ],
  sources: [
    { label: 'Heyheyo: cennik', href: 'https://heyheyo.com/cennik' },
    { label: 'fonio: cennik', href: 'https://www.fonio.ai/pl/cennik/' },
    { label: 'Daktela: cennik', href: 'https://daktela.com/pl/cennik' },
    { label: 'odbierze.ai: cennik', href: 'https://odbierze.ai/cennik' },
    { label: 'ElevenLabs: cennik agentów głosowych', href: 'https://elevenlabs.io/pricing/agents' },
  ],
  related: [
    { label: 'Porównanie dostawców voicebotów', href: '/blog/porownanie-voicebotow' },
    { label: 'Policz miesięczny koszt voicebota na swoich stawkach', href: '/kalkulator-kosztu-voicebota' },
    { label: 'Cennik wdrożeń AI', href: '/cennik' },
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'Kalkulator ROI', href: '/kalkulator' },
    { label: 'Ile kosztuje chatbot AI', href: '/blog/ile-kosztuje-chatbot-ai' },
    { label: 'Agent AI czy nowy pracownik', href: '/blog/agent-ai-czy-nowy-pracownik' },
  ],
  ctaHeading: 'Policzmy koszt voicebota na Twoich liczbach',
  ctaSub:
    'Powiedz nam, ile telefonów dziennie odbiera zespół i ile z nich zostaje bez odpowiedzi, a przygotujemy wycenę razem z symulacją miesięcznego kosztu minut. Konsultacja jest bezpłatna, a jeśli rachunek się nie spina, powiemy to wprost.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
