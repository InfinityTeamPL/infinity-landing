/* Ścieżka „Claude, Codex i agenci AI" w Akademii AI.
   Fakty o planach, trybach i instalacji sprawdzone w oficjalnych
   dokumentacjach 23.12.2026. Narzędzia zmieniają się co kilka tygodni,
   więc przy każdej edycji sprawdź źródła i popraw datę `updated`. */

import type { Lesson } from './akademia';

const SPRAWDZONE = '2026-12-23';

export const LEKCJE_AI: Lesson[] = [
  {
    slug: 'claude-chatgpt-czy-codex',
    number: 1,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Claude, ChatGPT czy Codex: co wybrać do czego',
    metaTitle: 'Claude czy ChatGPT? A może Codex? Co wybrać do pracy',
    metaDescription:
      'Claude, ChatGPT, Claude Code i Codex: czym się różnią, ile kosztują w grudniu 2026 i co wybrać do biura, dokumentów i budowania własnych narzędzi.',
    lead: 'Są dwie firmy i dwa rodzaje narzędzi. Gdy to rozdzielisz, wybór robi się prosty, a za zły zapłacisz najwyżej jeden miesiąc abonamentu.',
    sections: [
      {
        h2: 'Kto jest kim',
        paragraphs: [
          'Claude robi firma Anthropic, ChatGPT robi OpenAI. Obie mają czat do codziennych spraw i osobne narzędzie, które pracuje na plikach i pisze programy. U Anthropic to Claude Code, u OpenAI Codex.',
          'Porównywanie „Claude czy Codex” miesza więc dwie rzeczy. Uczciwe pary to Claude i ChatGPT, a obok Claude Code i Codex.',
        ],
      },
      {
        h2: 'Co wybrać do konkretnej pracy',
        paragraphs: ['Zacznij od zadania, które masz na biurku:'],
        list: [
          'Maile, pisma, streszczenia, pomysły: czat, Claude albo ChatGPT. Oba sobie poradzą.',
          'Praca na wielu plikach, raporty, porządki w folderach: Claude Cowork albo ChatGPT w aplikacji na komputer.',
          'Własna strona, kalkulator, skrypt, małe narzędzie: Claude Code albo Codex.',
          'Agent, który rozmawia z Twoimi klientami: to już osobny projekt, a nie abonament na czat.',
        ],
      },
      {
        h2: 'Ile to kosztuje',
        paragraphs: ['Ceny miesięczne z oficjalnych stron, sprawdzone 23 grudnia 2026. Zmieniają się, więc przed zakupem zajrzyj do źródeł na dole.'],
        list: [
          'Claude: plan darmowy, Pro za 20 dolarów (17 przy płatności za rok), wyżej Max za 100 i Ultra za 200 dolarów. Claude Code dopiero od Pro.',
          'ChatGPT: plan darmowy, Go za 34,99 zł, Plus za 99,99 zł, Pro od 439 zł. Codex jest w każdym planie, w darmowym i Go z ograniczeniami.',
        ],
      },
      {
        h2: 'Test, który rozstrzyga lepiej niż rankingi',
        paragraphs: [
          'Rankingi modeli zmieniają się co kilka tygodni i mało mówią o Twojej pracy. Weź trzy swoje zadania, daj to samo polecenie obu narzędziom i porównaj, ile musiałeś poprawić. Godzina roboty i wiesz.',
        ],
        prompt: {
          label: 'Polecenie do porównania obu narzędzi',
          text: `Oto materiał z mojej pracy: [wklej, bez danych osobowych]

Przygotuj: [co ma powstać].
Odbiorca: [kto to przeczyta].
Najwyżej [liczba] zdań.
Na końcu wypisz, czego nie wiesz i co warto sprawdzić.`,
        },
      },
      {
        h2: 'Uwaga na stare poradniki',
        paragraphs: [
          'W sieci jest mnóstwo instrukcji, jak zbudować „własnego GPT”. Są już nieaktualne: OpenAI wycofał tę funkcję 11 grudnia 2026 roku, a na kontach osobistych nie da się tworzyć nowych. Do stałej pracy nad jednym tematem firma poleca projekty, a do rozszerzania możliwości wtyczki.',
          'Zniknął też osobny tryb agenta w ChatGPT. Zadanie opisujesz teraz w zwykłym polu wiadomości. Dlatego przy każdej lekcji w tej ścieżce podajemy datę sprawdzenia.',
        ],
      },
    ],
    takeaways: [
      'Czat to Claude albo ChatGPT, praca na plikach i kodzie to Claude Code albo Codex.',
      'Codex jest w każdym planie ChatGPT, a Claude Code tylko w płatnych planach Claude.',
      'Najlepszy test to trzy własne zadania, a nie ranking.',
      'Poradniki o tworzeniu własnych GPT straciły ważność w grudniu 2026.',
    ],
    faq: [
      { q: 'Czy muszę mieć oba abonamenty?', a: 'Nie. Zacznij od jednego. Drugi ma sens dopiero wtedy, gdy umiesz wskazać zadanie, w którym jest wyraźnie lepszy.' },
      { q: 'Co się stało z własnymi GPT?', a: 'OpenAI wycofał je 11 grudnia 2026 roku, z wyjątkiem części kont Enterprise, które dostały więcej czasu. Stare rozmowy zostają w historii. Instrukcje i pliki ze swojego GPT możesz przenieść do projektu.' },
      { q: 'Czy darmowe wersje wystarczą?', a: 'Do sprawdzenia, czy AI pomaga w Twojej pracy, tak. Przy codziennym używaniu zwykle szybko trafisz na limity.' },
    ],
    related: [
      { label: 'Claude po polsku: od czego zacząć', href: '/akademia/claude-od-czego-zaczac' },
      { label: 'Agent AI a chatbot', href: '/blog/agent-ai-a-chatbot' },
    ],
    sources: [
      { label: 'Cennik Claude', href: 'https://claude.com/pricing' },
      { label: 'Cennik ChatGPT', href: 'https://chatgpt.com/pricing' },
      { label: 'Codex w planach ChatGPT (pomoc OpenAI)', href: 'https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan' },
      { label: 'Wycofanie własnych GPT (pomoc OpenAI)', href: 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq' },
      { label: 'Tryb agenta w ChatGPT (pomoc OpenAI)', href: 'https://help.openai.com/en/articles/11752874-chatgpt-agent' },
    ],
  },
  {
    slug: 'claude-od-czego-zaczac',
    number: 2,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Claude po polsku: od czego zacząć',
    metaTitle: 'Claude po polsku: od czego zacząć w pierwszą godzinę',
    metaDescription:
      'Claude AI po polsku krok po kroku: darmowe konto, pierwsze zadanie z Twojej pracy, projekt z dokumentami i ustawienie prywatności, które warto sprawdzić.',
    lead: 'Pierwszą godzinę z Claude najlepiej spędzić na jednym prawdziwym zadaniu z pracy. Zabawa w pytania o pogodę niczego Ci nie powie.',
    sections: [
      {
        h2: 'Konto i język',
        paragraphs: [
          'Claude działa w przeglądarce, na telefonie i jako aplikacja na komputer. Piszesz po polsku, dostajesz odpowiedź po polsku. Niczego nie trzeba przełączać.',
          'Zacznij od darmowego konta. Wystarczy do rozmów, wgrywania dokumentów i założenia kilku projektów. Plan Pro kosztuje 20 dolarów miesięcznie albo 17, jeśli płacisz za rok z góry (cennik z grudnia 2026). Dopłacisz wtedy, gdy zaczniesz dobijać do limitów albo zechcesz używać Claude Code, bo w darmowym planie go nie ma.',
        ],
      },
      {
        h2: 'Najpierw jedno ustawienie',
        paragraphs: [
          'Zanim wkleisz cokolwiek z firmy, wejdź w ustawienia, w zakładkę dotyczącą prywatności, i znajdź opcję „Help improve our AI models”. Decyduje o tym, czy Twoje rozmowy mogą służyć do trenowania kolejnych modeli. Na planach dla osób prywatnych, także płatnych, trzeba ją wyłączyć samemu.',
          'Plany firmowe działają inaczej: na warunkach komercyjnych Anthropic domyślnie nie trenuje modeli na danych klientów. Więcej o tym, co wolno wkleić, jest w ostatniej lekcji tej ścieżki.',
        ],
      },
      {
        h2: 'Pierwsze zadanie',
        paragraphs: [
          'Weź coś, co robisz co tydzień i czego nie lubisz. Długi mail od klienta, na który trzeba odpisać. Notatki ze spotkania. Opis produktu. Wklej materiał, najlepiej bez nazwisk, i napisz, co ma powstać.',
          'Pierwsza odpowiedź rzadko jest dobra. To normalne. Zamiast zaczynać od nowa, powiedz, co jest nie tak: za długie, zbyt oficjalne, pomija termin. Po dwóch albo trzech poprawkach zobaczysz, czy to narzędzie oszczędza Ci czas przy tym zadaniu.',
        ],
        prompt: {
          label: 'Polecenie do skopiowania',
          text: `Poniżej wklejam wiadomość od klienta.

1. Wypisz w punktach, o co klient pyta i czego oczekuje.
2. Napisz odpowiedź: uprzejmie, krótko, najwyżej 8 zdań.
3. Jeśli brakuje Ci informacji, nie zgaduj. Wypisz, o co mam uzupełnić odpowiedź.

Wiadomość:
[wklej tutaj]`,
        },
      },
      {
        h2: 'Projekt, czyli koniec z tłumaczeniem od zera',
        paragraphs: [
          'Projekt to osobne miejsce z własną historią rozmów i własnymi dokumentami. Wgrywasz cennik, opis oferty albo wzór pisma i każda rozmowa w tym projekcie już o nich wie. Na darmowym koncie możesz mieć pięć projektów.',
          'Dobry pierwszy projekt to „Odpowiedzi do klientów”. Wrzuć do niego ofertę, najczęstsze pytania i trzy maile, z których jesteś zadowolony. Te trzy maile zrobią więcej niż długi opis stylu.',
        ],
      },
      {
        h2: 'Czego nie brać na wiarę',
        paragraphs: [
          'Claude potrafi pomylić się pewnym tonem. Liczby, daty, przepisy i nazwiska sprawdzasz sam, zawsze. Jeśli odpowiedź ma trafić do klienta albo urzędu, traktuj ją jak szkic od nowego pracownika: zdolnego, ale w pierwszym tygodniu pracy.',
        ],
      },
    ],
    takeaways: [
      'Zacznij od darmowego konta i jednego zadania, które powtarzasz co tydzień.',
      'Przed wklejeniem danych sprawdź w ustawieniach prywatności opcję o ulepszaniu modeli.',
      'Projekt z trzema dobrymi przykładami działa lepiej niż długi opis stylu.',
      'Liczby, daty i przepisy zawsze sprawdzasz sam.',
    ],
    faq: [
      { q: 'Czy Claude jest darmowy?', a: 'Tak, jest plan bezpłatny z limitem użycia. Obejmuje rozmowy, projekty (do pięciu) i Skills. Nie ma w nim Claude Code ani Cowork, te są w planach płatnych.' },
      { q: 'Czy Claude mówi po polsku?', a: 'Tak. Piszesz po polsku i dostajesz odpowiedź po polsku, także przy dokumentach. Jeśli wkleisz angielski tekst, możesz poprosić o odpowiedź albo streszczenie po polsku.' },
    ],
    related: [
      { label: 'Jak pisać polecenia, żeby AI zrobiło to, o co prosisz', href: '/akademia/jak-pisac-polecenia-do-ai' },
      { label: 'Czego nie wklejać do czatu AI', href: '/akademia/dane-firmy-w-czacie-ai' },
    ],
    sources: [
      { label: 'Cennik i porównanie planów Claude', href: 'https://claude.com/pricing' },
      { label: 'Czym są projekty w Claude (pomoc Claude)', href: 'https://support.claude.com/en/articles/9517075-what-are-projects' },
      { label: 'Darmowe kursy Anthropic po angielsku', href: 'https://academy.claude.com' },
    ],
  },
  {
    slug: 'jak-pisac-polecenia-do-ai',
    number: 3,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Jak pisać polecenia, żeby AI zrobiło to, o co prosisz',
    metaTitle: 'Jak pisać prompty po polsku: prosty schemat i przykłady',
    metaDescription:
      'Jak pisać polecenia do Claude, ChatGPT i Codexa. Pięć rzeczy, które powinny się w nich znaleźć, przykład przed i po oraz szablon do skopiowania.',
    lead: 'Nie potrzebujesz magicznych formułek. Potrzebujesz napisać to, co powiedziałbyś nowemu pracownikowi, który nic nie wie o Twojej firmie.',
    sections: [
      {
        h2: 'Ta sama prośba, dwa wyniki',
        paragraphs: [
          '„Napisz ofertę na sprzątanie biur” da Ci tekst, który pasuje do każdej firmy w Polsce, czyli do żadnej. AI nie wie, ile masz osób, czym się różnisz i do kogo piszesz. Wypełni więc luki ogólnikami.',
          'Teraz wersja druga: „Napisz ofertę sprzątania biura 400 m² dla kancelarii w Rzeszowie. Przychodzimy po 18:00, mamy własne środki, umowa na czas nieokreślony. Klient narzekał na poprzednią firmę, że ciągle zmieniała ludzi, a u nas przychodzi ta sama osoba. Ma być na pół strony, bez przymiotników”. Tu już jest z czego pisać.',
        ],
      },
      {
        h2: 'Pięć rzeczy, które warto podać',
        paragraphs: ['Nie musisz wypełniać wszystkich za każdym razem. Gdy wynik jest słaby, przejdź po liście i zobacz, której zabrakło.'],
        list: [
          'Co ma powstać: mail, tabela, lista, plik.',
          'Dla kogo i po co. Inaczej pisze się do prezesa, inaczej do stałego klienta.',
          'Materiał, na którym AI ma pracować, wklejony albo dołączony.',
          'Ograniczenia: długość, ton, czego nie pisać.',
          'Po czym poznasz, że jest dobrze. Najlepiej przykład, który Ci się podoba.',
        ],
      },
      {
        h2: 'Szablon na początek',
        paragraphs: ['Skopiuj, uzupełnij nawiasy i zapisz sobie wersję, która się sprawdziła. Po miesiącu będziesz mieć własny zestaw poleceń, lepszy niż gotowce z internetu.'],
        prompt: {
          label: 'Szablon polecenia',
          text: `Zadanie: [co ma powstać]
Dla kogo: [odbiorca i co ma po przeczytaniu zrobić]
Kontekst: [2-3 zdania o sytuacji]
Materiał: [wklej tekst albo dołącz plik]
Zasady: [długość, ton, czego unikać]
Przykład, który mi się podoba: [wklej]

Zanim zaczniesz, zadaj mi najwyżej 3 pytania, jeśli czegoś brakuje.
Jeśli czegoś nie wiesz, napisz to wprost, zamiast zgadywać.`,
        },
      },
      {
        h2: 'Dwa zdania, które robią największą różnicę',
        paragraphs: [
          'Pierwsze: „zadaj mi pytania, zanim zaczniesz”. AI zwykle woli zgadywać, niż dopytać, więc trzeba mu na to pozwolić. Drugie: „jeśli czegoś nie wiesz, napisz to wprost”. Nie usuwa pomyłek, ale częściej zobaczysz lukę zamiast zmyślonej liczby.',
          'Przy większym zadaniu poproś najpierw o plan. Czytasz pięć punktów, poprawiasz jeden, dopiero potem prosisz o całość. Poprawienie planu trwa minutę, a poprawianie gotowego dokumentu dużo dłużej.',
        ],
      },
      {
        h2: 'Kiedy zacząć nową rozmowę',
        paragraphs: [
          'Długa rozmowa o wszystkim działa gorzej niż kilka krótkich. Stare wątki mieszają się z nowym zadaniem. Nowy temat to nowa rozmowa, a jeśli coś z poprzedniej jest potrzebne, poproś o podsumowanie w dziesięciu punktach i wklej je na start.',
        ],
      },
    ],
    takeaways: [
      'Pisz tak, jakbyś tłumaczył zadanie nowej osobie w firmie.',
      'Słaby wynik zwykle oznacza, że zabrakło kontekstu albo przykładu.',
      'Pozwól AI zadawać pytania i przyznawać, że czegoś nie wie.',
      'Przy większych zadaniach najpierw plan, potem całość.',
    ],
    faq: [
      { q: 'Czy te same polecenia działają w Claude i ChatGPT?', a: 'W dużej mierze tak. Schemat z tej lekcji nie zależy od narzędzia. Różnić się będzie styl odpowiedzi, dlatego ważne polecenia sprawdź w narzędziu, którego naprawdę używasz.' },
      { q: 'Czy lepiej pisać po angielsku?', a: 'Do zwykłej pracy biurowej pisz po polsku, zwłaszcza gdy wynik ma być po polsku. Najważniejsze jest to, żebyś umiał dokładnie powiedzieć, o co Ci chodzi.' },
    ],
    related: [
      { label: 'Jak stworzyć agenta AI krok po kroku', href: '/akademia/jak-stworzyc-agenta-ai' },
      { label: 'Słownik pojęć AI', href: '/slownik' },
    ],
  },
  {
    slug: 'claude-code-dla-poczatkujacych',
    number: 4,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Claude Code dla początkujących, także bez programowania',
    metaTitle: 'Claude Code: jak zacząć. Instalacja i pierwsze zadanie',
    metaDescription:
      'Claude Code po polsku: co to jest, jak zainstalować na Windows i Macu, czym jest CLAUDE.md i tryb planowania oraz bezpieczne pierwsze zadanie na plikach.',
    lead: 'Czat odpowiada na pytania. Claude Code otwiera folder na Twoim komputerze, czyta pliki, zmienia je i uruchamia polecenia. Dlatego daje więcej i dlatego trzeba z nim uważać.',
    sections: [
      {
        h2: 'Do czego przydaje się poza programowaniem',
        paragraphs: [
          'Nazwa sugeruje kod i do kodu to narzędzie powstało. Ale folder z plikami to folder z plikami. Claude Code może przejrzeć sto PDF-ów i zrobić z nich tabelę, zmienić nazwy zdjęć według jednego wzoru albo połączyć raporty z dwunastu miesięcy.',
          'Zbudujesz nim też małe narzędzie dla siebie: kalkulator wyceny, prostą stronę, skrypt, który co miesiąc składa to samo zestawienie. Kodu nie musisz pisać. Musisz umieć sprawdzić, czy wynik jest dobry.',
        ],
      },
      {
        h2: 'Instalacja',
        paragraphs: [
          'Potrzebujesz płatnego planu Claude, bo darmowy nie obejmuje Claude Code. Najłatwiejszy start to aplikacja Claude na komputer, bez terminala. Jeśli wolisz terminal, użyj jednego z poleceń poniżej, a potem wpisz „claude” w folderze, w którym chcesz pracować.',
          'Na Windowsie dokumentacja zaleca też Git for Windows, ale nie jest konieczny. Polecenia kopiuj z oficjalnej strony, a nie z przypadkowego poradnika. Wklejasz do komputera coś, co się od razu wykona.',
        ],
        prompt: {
          label: 'Instalacja w terminalu',
          text: `Windows (PowerShell):
irm https://claude.ai/install.ps1 | iex

macOS i Linux:
curl -fsSL https://claude.ai/install.sh | bash

Sprawdzenie, czy działa:
claude --version`,
        },
      },
      {
        h2: 'Bezpieczne pierwsze zadanie',
        paragraphs: [
          'Zrób kopię folderu z kilkunastoma plikami i pracuj na kopii. Włącz tryb planowania: Claude czyta i proponuje, ale niczego nie zmienia. Dopiero gdy plan Ci odpowiada, pozwalasz mu działać.',
          'W zwykłym trybie Claude Code pyta o zgodę przed większością zmian i poleceń. Czytaj te pytania. Tryb, który pomija wszystkie pytania, jest przeznaczony do odizolowanych środowisk, nie do komputera z dokumentami firmy.',
        ],
        prompt: {
          label: 'Pierwsze polecenie, w trybie planowania',
          text: `W tym folderze są faktury w PDF.
Przejrzyj je i zaproponuj, jak zrobić z nich tabelę w pliku CSV:
numer, data, sprzedawca, kwota netto, VAT, brutto.

Na razie nic nie zmieniaj. Pokaż plan i 3 przykładowe wiersze.
Jeśli którejś faktury nie da się odczytać, wypisz jej nazwę.`,
        },
      },
      {
        h2: 'CLAUDE.md, czyli pamięć projektu',
        paragraphs: [
          'W folderze możesz położyć plik CLAUDE.md. To zwykły tekst z instrukcjami, który Claude czyta na początku każdej sesji. Wpisujesz tam rzeczy, które inaczej powtarzałbyś co dzień: jak nazywać pliki, czego nie ruszać, jak ma wyglądać raport.',
          'Zacznij od pięciu linijek. Dopisuj regułę wtedy, gdy drugi raz poprawiasz ten sam błąd. Długi plik pisany na zapas zwykle szkodzi, bo ważne zasady giną między oczywistymi.',
        ],
      },
      {
        h2: 'Co dalej',
        paragraphs: ['Gdy podstawy wejdą w nawyk, zajrzyj do tych trzech rzeczy. Nie wcześniej, bo na starcie tylko odciągają uwagę.'],
        list: [
          'Subagenci: osobne zadania wykonywane we własnym kontekście, na przykład jeden szuka, drugi sprawdza.',
          'Hooki: polecenia uruchamiane zawsze w określonym momencie, na przykład po każdej zmianie pliku.',
          'MCP: podłączanie narzędzi firmy, o czym jest osobna lekcja.',
        ],
      },
    ],
    takeaways: [
      'Claude Code pracuje na plikach w folderze, a nie tylko odpowiada.',
      'Zaczynaj na kopii i w trybie planowania.',
      'W CLAUDE.md trzymaj krótkie zasady, które inaczej byś powtarzał.',
      'Nie musisz pisać kodu, ale musisz umieć sprawdzić wynik.',
    ],
    faq: [
      { q: 'Czy Claude Code jest darmowy?', a: 'Nie w darmowym planie Claude. Jest w planach płatnych, od Pro w górę. Można też płacić za użycie przez API.' },
      { q: 'Czy muszę znać terminal?', a: 'Nie. Claude Code działa także w aplikacji na komputer, w przeglądarce i w edytorach kodu. Terminal jest jedną z możliwości.' },
      { q: 'Czy może mi coś skasować?', a: 'Może, jeśli mu na to pozwolisz. Dlatego na początku pracuj na kopii, czytaj pytania o zgodę i miej kopię zapasową ważnych dokumentów.' },
    ],
    related: [
      { label: 'Co to jest MCP i po co firmie', href: '/akademia/co-to-jest-mcp' },
      { label: 'Automatyzacja procesów z AI', href: '/uslugi/automatyzacja-procesow-ai' },
    ],
    sources: [
      { label: 'Instalacja Claude Code (dokumentacja)', href: 'https://code.claude.com/docs/en/setup' },
      { label: 'Tryby uprawnień w Claude Code', href: 'https://code.claude.com/docs/en/permission-modes' },
      { label: 'Pamięć i plik CLAUDE.md', href: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    slug: 'codex-dla-poczatkujacych',
    number: 5,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Codex dla początkujących: co to jest i jak zacząć',
    metaTitle: 'Codex od OpenAI: co to jest i jak zacząć po polsku',
    metaDescription:
      'Codex po polsku: co potrafi, w jakich planach ChatGPT jest, jak go zainstalować, jakie uprawnienia wybrać i co wpisać jako pierwsze zadanie.',
    lead: 'Codex to agent OpenAI, który buduje i zmienia programy. Opisujesz, co ma powstać, a on pisze kod, uruchamia go i poprawia błędy. Masz go już w swoim planie ChatGPT.',
    sections: [
      {
        h2: 'Gdzie go znajdziesz',
        paragraphs: [
          'Najprościej w aplikacji ChatGPT na komputer, gdzie Codex ma osobny widok. Aplikacja działa na Windowsie i macOS, na Linuksie w wersji wstępnej. Jest też wersja do terminala, rozszerzenie do edytorów takich jak VS Code oraz praca w chmurze.',
          'Codex jest w każdym planie ChatGPT, także w darmowym, tyle że z ograniczeniami. Pracy w chmurze nie ma w planach darmowym i Go.',
        ],
      },
      {
        h2: 'Codex czy zwykły ChatGPT',
        paragraphs: [
          'Do maili, dokumentów i prezentacji wystarczy ChatGPT. Mówi prostszym językiem i nie zasypie Cię szczegółami technicznymi. Codex otwórz wtedy, gdy ma powstać coś, co działa: strona, kalkulator, skrypt, małe narzędzie dla zespołu.',
        ],
      },
      {
        h2: 'Instalacja',
        paragraphs: [
          'Jeśli dopiero zaczynasz, pobierz aplikację na komputer i pomiń terminal. Jeśli chcesz wersję terminalową, użyj jednego z poleceń poniżej. Potem wpisz „codex” i wybierz logowanie kontem ChatGPT. Można też podać klucz API, ale to osobny rachunek.',
        ],
        prompt: {
          label: 'Instalacja w terminalu',
          text: `Windows:
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

macOS i Linux:
curl -fsSL https://chatgpt.com/codex/install.sh | sh

Uruchomienie:
codex`,
        },
      },
      {
        h2: 'Uprawnienia: sprawdź je przed pierwszym zadaniem',
        paragraphs: ['W aplikacji na komputer domyślnie część próśb o zgodę ocenia za Ciebie drugi model. Na początku lepiej przełączyć się na pierwszą opcję z listy i samemu zobaczyć, o co Codex prosi.'],
        list: [
          'Ask for approval: Ty zatwierdzasz prośby. Najlepsze na start.',
          'Approve for me: kwalifikujące się prośby sprawdza osobny model AI.',
          'Full access: bez ograniczeń i bez pytań. Nie na komputerze z dokumentami firmy.',
        ],
      },
      {
        h2: 'Pierwsze zadanie',
        paragraphs: [
          'Załóż pusty folder i poproś o coś małego, co od razu zobaczysz na ekranie. Prosty kalkulator w jednym pliku nadaje się świetnie. Nic nie zepsujesz, a po kwadransie wiesz, jak wygląda współpraca.',
        ],
        prompt: {
          label: 'Pierwsze polecenie w pustym folderze',
          text: `Zrób kalkulator wyceny sprzątania w jednym pliku HTML, po polsku.

Pola: metraż, liczba sprzątań w tygodniu, mycie okien (tak/nie).
Wynik: cena miesięczna netto i brutto.
Stawki wpisz na górze pliku, żebym mógł je łatwo zmienić.
Ma działać na telefonie.

Najpierw pokaż plan w 5 punktach i poczekaj na moją zgodę.
Na końcu powiedz, jak sprawdzić, czy liczy dobrze.`,
        },
      },
      {
        h2: 'AGENTS.md, czyli stałe zasady',
        paragraphs: [
          'Codex przed pracą czyta plik AGENTS.md. Możesz mieć jeden ogólny i osobny w każdym projekcie. Wpisz do niego zasady, które inaczej byś powtarzał: język, wygląd, czego nie ruszać, jak sprawdzić wynik. W Claude Code tę samą rolę pełni plik CLAUDE.md.',
          'Codex obsługuje też Skille i MCP, więc wiedza z pozostałych lekcji tej ścieżki przyda się w obu narzędziach.',
        ],
      },
    ],
    takeaways: [
      'Codex otwórz, gdy ma powstać działające narzędzie. Do pism wystarczy ChatGPT.',
      'Na start aplikacja na komputer i tryb, w którym sam zatwierdzasz prośby.',
      'Pierwsze zadanie rób w pustym folderze.',
      'Stałe zasady trzymaj w pliku AGENTS.md.',
    ],
    faq: [
      { q: 'Czy Codex jest darmowy?', a: 'Jest dostępny także w darmowym planie ChatGPT, z ograniczeniami. Do regularnej pracy zwykle potrzebny będzie plan płatny.' },
      { q: 'Codex czy Claude Code: co lepsze?', a: 'Robią podobne rzeczy i oba szybko się zmieniają. Jeśli płacisz już za ChatGPT, zacznij od Codexa, bo masz go w cenie. Jeśli masz płatny plan Claude, zacznij od Claude Code. Zasady z tej ścieżki przeniesiesz między nimi bez problemu.' },
      { q: 'Czy moje projekty trafią do trenowania modeli?', a: 'Na kontach osobistych jest to domyślnie włączone. Wyłączysz to w ustawieniach, w Data controls, przy opcji „Improve the model for everyone”, która obejmuje też Codexa. W planach Business i Enterprise dane domyślnie nie służą do trenowania.' },
    ],
    related: [
      { label: 'Claude Code dla początkujących', href: '/akademia/claude-code-dla-poczatkujacych' },
      { label: 'Jak stworzyć agenta AI krok po kroku', href: '/akademia/jak-stworzyc-agenta-ai' },
    ],
    sources: [
      { label: 'Codex w terminalu (dokumentacja OpenAI)', href: 'https://learn.chatgpt.com/docs/codex/cli' },
      { label: 'Tryby uprawnień', href: 'https://learn.chatgpt.com/docs/permission-modes' },
      { label: 'Plik AGENTS.md', href: 'https://learn.chatgpt.com/docs/agent-configuration/agents-md' },
      { label: 'Ustawienia danych w ChatGPT', href: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt' },
    ],
  },
  {
    slug: 'claude-cowork-i-skills',
    number: 6,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Claude Cowork i Skills w zwykłym biurze',
    metaTitle: 'Claude Cowork i Skills: co to jest i jak użyć w biurze',
    metaDescription:
      'Czym jest Claude Cowork, czym są Skills i jak zrobić własny bez programowania. Przykłady z biura, dostępność w planach i zasady bezpieczeństwa.',
    lead: 'Cowork wykonuje zadanie na plikach, które mu wskażesz. Skill to przepis, dzięki któremu za każdym razem robi to tak samo. Razem zastępują sporo klikania.',
    sections: [
      {
        h2: 'Cowork: dajesz cel, a nie pytanie',
        paragraphs: [
          'Anthropic opisuje Cowork jako agenta do pracy biurowej, bez kodu. Podajesz cel, wskazujesz foldery i narzędzia, a on przechodzi przez kolejne kroki. Przykład: „z tych notatek zrób prezentację na dziesięć slajdów i zestawienie zadań w arkuszu”.',
          'Działa na komputerze z Windowsem i macOS, na Linuksie w wersji beta, a także w przeglądarce i na telefonie. Jest w planach płatnych. W darmowym go nie znajdziesz.',
        ],
      },
      {
        h2: 'Skill: przepis zapisany raz',
        paragraphs: [
          'Jeśli trzeci raz tłumaczysz AI, jak ma wyglądać Twój raport tygodniowy, pora zrobić z tego Skill. To mały pakiet z plikiem SKILL.md, w którym opisany jest sposób wykonania zadania.',
          'Nie musisz tego pliku pisać sam. Opowiadasz w rozmowie, jak robisz dane zadanie, Claude dopytuje i składa Skill za Ciebie. Trzeba mieć włączone wykonywanie kodu w ustawieniach. Potem testujesz na dwóch starych przypadkach i poprawiasz.',
        ],
        prompt: {
          label: 'Polecenie, od którego zaczniesz Skill',
          text: `Chcę zrobić Skill do zadania, które powtarzam co tydzień: [nazwa].

Opiszę Ci, jak to robię dzisiaj. Zadawaj pytania po jednym, aż będziesz
wiedzieć: skąd biorę dane, jakie są kroki, jak wygląda dobry wynik
i jakie błędy zdarzają się najczęściej.
Potem przygotuj Skill i przetestujmy go na przykładzie z zeszłego tygodnia.`,
        },
      },
      {
        h2: 'Od czego zacząć w biurze',
        paragraphs: ['Wybierz zadanie, które się powtarza i którego wynik łatwo sprawdzić. Na przykład:'],
        list: [
          'raport tygodniowy z trzech arkuszy, zawsze w tym samym układzie,',
          'protokół ze spotkania z listą zadań i osób,',
          'sprawdzenie umowy według własnej listy punktów, zanim zobaczy ją prawnik,',
          'porządkowanie folderu ze skanami i nadawanie nazw.',
        ],
      },
      {
        h2: 'Zasady, zanim dasz dostęp do plików',
        paragraphs: [
          'Cowork naprawdę działa na Twoich plikach i w podłączonych narzędziach. Według opisu produktu usunięcie czegokolwiek wymaga Twojej zgody, ale zmieniony arkusz też potrafi narobić szkód. Daj mu osobny folder roboczy zamiast całego dysku.',
          'Uważaj też na cudze dokumenty i strony. Zdarza się, że ktoś ukryje w tekście polecenie skierowane do AI. Skille od obcych osób traktuj jak programy z internetu: najpierw zajrzyj, co jest w środku.',
        ],
      },
    ],
    takeaways: [
      'Cowork wykonuje zadanie, Skill pilnuje, żeby zawsze robił je tak samo.',
      'Skill zrobisz rozmową, bez programowania.',
      'Dobre pierwsze zadanie powtarza się co tydzień i łatwo sprawdzić jego wynik.',
      'Dawaj dostęp do jednego folderu roboczego, nie do całego dysku.',
    ],
    faq: [
      { q: 'Czym Cowork różni się od Claude Code?', a: 'Cowork jest pomyślany do pracy biurowej: dokumentów, arkuszy i podłączonych narzędzi. Claude Code powstał do pracy z kodem i daje więcej kontroli, ale wymaga więcej wiedzy.' },
      { q: 'Czy Skill działa na darmowym koncie?', a: 'Cennik wymienia Skills także w darmowym planie. Cowork jest tylko w płatnych.' },
    ],
    related: [
      { label: 'Claude Code dla początkujących', href: '/akademia/claude-code-dla-poczatkujacych' },
      { label: 'Automatyzacja HR', href: '/uslugi/automatyzacja-hr' },
    ],
    sources: [
      { label: 'Claude Cowork (strona produktu)', href: 'https://claude.com/product/cowork' },
      { label: 'Cowork w przeglądarce, na komputerze i telefonie', href: 'https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile' },
      { label: 'Tworzenie Skilla w rozmowie z Claude', href: 'https://support.claude.com/en/articles/12599426-how-to-create-a-skill-with-claude-through-conversation' },
    ],
  },
  {
    slug: 'jak-stworzyc-agenta-ai',
    number: 7,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Jak stworzyć agenta AI krok po kroku',
    metaTitle: 'Jak stworzyć agenta AI krok po kroku (bez kodu i z kodem)',
    metaDescription:
      'Jak stworzyć własnego agenta AI: wybór zadania, opis na jednej stronie, dostęp do danych, testy i trzy drogi budowy. Z szablonem do skopiowania.',
    lead: 'Agent AI to model, który dostał cel, narzędzia i granice. Najtrudniejsze jest dobre opisanie pracy, którą ma wykonać. Samo składanie idzie dziś zaskakująco szybko.',
    sections: [
      {
        h2: 'Co odróżnia agenta od czatu',
        paragraphs: [
          'Czat odpowiada na to, co napiszesz. Agent dostaje cel i sam wybiera kolejne kroki: sprawdza skrzynkę, zagląda do cennika, przygotowuje odpowiedź, a gdy czegoś nie wie, oddaje sprawę człowiekowi.',
          'Jeśli zadanie zawsze wygląda identycznie, agent jest zbędny. Zwykła automatyzacja albo skrypt zrobi to taniej i nie będzie się mylić. Agent ma sens tam, gdzie trzeba przeczytać tekst pisany przez człowieka i podjąć prostą decyzję.',
        ],
      },
      {
        h2: 'Krok 1. Wybierz jedno zadanie',
        paragraphs: [
          'Nie „obsługa klienta”, tylko „odpowiedzi na pytania o termin dostawy”. Dobre pierwsze zadanie zdarza się co najmniej kilka razy w tygodniu, ma jasny dobry wynik, a pomyłka w nim nie kosztuje dużo.',
          'Umowy, przelewy i decyzje o ludziach zostaw na później albo zostaw je sobie.',
        ],
      },
      {
        h2: 'Krok 2. Opisz pracę na jednej stronie',
        paragraphs: ['Wypełnij to, zanim otworzysz jakiekolwiek narzędzie. Jeżeli utkniesz na którymś punkcie, agent też na nim utknie.'],
        prompt: {
          label: 'Karta agenta do wypełnienia',
          text: `Cel: [co ma być załatwione, jednym zdaniem]
Kiedy startuje: [nowy mail, godzina, kliknięcie]
Skąd bierze wiedzę: [cennik, baza, dokumenty]
Co może zrobić sam: [np. przygotować szkic odpowiedzi]
Co wymaga zgody człowieka: [np. wysłanie, zmiana ceny]
Czego nie robi nigdy: [np. nie obiecuje rabatu]
Kiedy oddaje sprawę: [np. reklamacja, brak danych]
Po czym poznam, że działa: [np. 8 z 10 szkiców bez poprawek]`,
        },
      },
      {
        h2: 'Krok 3. Wybierz drogę',
        paragraphs: ['Są trzy sensowne drogi i nie trzeba zaczynać od najtrudniejszej.'],
        list: [
          'Bez kodu, w gotowej aplikacji: projekt albo Skill w Claude, Cowork na plikach. Dobre dla jednej osoby i do sprawdzenia, czy pomysł ma sens.',
          'Z pomocą Claude Code albo Codexa: opisujesz, co ma powstać, a narzędzie pisze kod. Dobre, gdy agent ma działać sam, na przykład co rano.',
          'Z programistą: gdy agent ma dostęp do bazy klientów, przyjmuje zamówienia albo rozmawia z obcymi ludźmi. Tu dochodzą uprawnienia, logi i odpowiedzialność.',
        ],
      },
      {
        h2: 'Krok 4. Daj najmniejszy możliwy dostęp',
        paragraphs: [
          'Na początku agent tylko czyta i przygotowuje szkice. Wysyła człowiek. Po dwóch tygodniach dobrych szkiców możesz oddać mu wysyłkę w najprostszych sprawach, a resztę zostawić pod kontrolą.',
          'Pamiętaj, że treść maila albo strony, którą agent czyta, może zawierać polecenie podrzucone przez kogoś obcego. Agent, który umie jednocześnie czytać obce wiadomości, widzieć poufne dane i sam wysyłać je na zewnątrz, to przepis na kłopoty.',
        ],
      },
      {
        h2: 'Krok 5. Przetestuj na starych sprawach',
        paragraphs: [
          'Weź dwadzieścia prawdziwych przypadków z ostatniego miesiąca, w tym kilka dziwnych. Puść agenta i porównaj z tym, co zrobił człowiek. Zapisz błędy, popraw instrukcję, puść jeszcze raz te same przypadki.',
          'Ten zestaw zostaje z Tobą. Każda zmiana instrukcji to ponowny test, bo poprawka jednej rzeczy potrafi zepsuć inną.',
        ],
      },
    ],
    takeaways: [
      'Najpierw karta zadania, potem narzędzie.',
      'Jeśli zadanie jest zawsze takie samo, wystarczy zwykła automatyzacja.',
      'Na starcie agent przygotowuje szkice, a wysyła człowiek.',
      'Dwadzieścia starych spraw to najlepszy test, jaki możesz zrobić.',
    ],
    faq: [
      { q: 'Czy stworzę agenta AI bez programowania?', a: 'Prostego, dla siebie, tak. Projekt, Skill albo Cowork w Claude wystarczą do wielu zadań biurowych. Agent, który ma rozmawiać z klientami albo zapisywać dane w systemie firmy, wymaga już kogoś technicznego.' },
      { q: 'Ile kosztuje własny agent?', a: 'Samodzielnie zaczniesz od ceny jednego płatnego planu miesięcznie. Agent zbudowany przez nas do jednego zadania i jednego kanału to od 5 000 zł netto, a szczegóły są w cenniku.' },
    ],
    related: [
      { label: 'Agent AI a chatbot: czym się różnią', href: '/blog/agent-ai-a-chatbot' },
      { label: 'Ile trwa wdrożenie agenta AI', href: '/blog/ile-trwa-wdrozenie-agenta-ai' },
      { label: 'Cennik wdrożeń', href: '/cennik' },
    ],
  },
  {
    slug: 'co-to-jest-mcp',
    number: 8,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Co to jest MCP i po co firmie',
    metaTitle: 'Co to jest MCP? Serwer MCP wyjaśniony prostym językiem',
    metaDescription:
      'MCP (Model Context Protocol) po ludzku: jak AI łączy się z programami firmy, czym jest serwer MCP, kiedy go potrzebujesz i na co uważać.',
    lead: 'MCP to wspólny sposób podłączania AI do innych programów. Dzięki niemu Claude czy Codex może zajrzeć do kalendarza, bazy albo sklepu, zamiast czekać, aż wkleisz mu dane.',
    sections: [
      {
        h2: 'Najprostsze porównanie',
        paragraphs: [
          'Pomyśl o USB. Kiedyś każde urządzenie miało własną wtyczkę, potem jedna zaczęła pasować do wszystkiego. MCP, czyli Model Context Protocol, robi to samo dla AI i programów. Raz przygotowane połączenie działa z różnymi aplikacjami AI, które ten standard obsługują.',
          'Standard jest otwarty. Ogłosiła go firma Anthropic 25 listopada 2024 roku, a pod koniec 2025 roku trafił pod skrzydła fundacji Agentic AI Foundation, działającej przy Linux Foundation.',
        ],
      },
      {
        h2: 'Czym jest serwer MCP',
        paragraphs: [
          'Słowo „serwer” brzmi jak szafa w serwerowni, a to zwykle mały program. Mówi AI: oto rzeczy, które umiem zrobić. Na przykład „pokaż wolne terminy”, „znajdź fakturę po numerze”, „dodaj zadanie”.',
          'Serwer lokalny działa na Twoim komputerze. Zdalny działa w sieci i łączysz się z nim przez internet, zwykle po zalogowaniu. Do popularnych usług gotowe połączenia już istnieją, więc zanim ktoś zacznie budować własne, sprawdź listę konektorów w swojej aplikacji.',
        ],
      },
      {
        h2: 'Kiedy firmie się to przydaje',
        paragraphs: ['Dobry sygnał: ktoś codziennie kopiuje dane z jednego programu i wkleja je do czatu. Typowe przypadki:'],
        list: [
          'pytania o stan magazynu albo zamówienia zadawane zwykłym zdaniem,',
          'raport z bazy bez czekania na osobę, która umie pisać zapytania,',
          'szkic odpowiedzi do klienta z danymi z CRM,',
          'własny, starszy system, do którego nie ma gotowej integracji.',
        ],
      },
      {
        h2: 'Kiedy go nie potrzebujesz',
        paragraphs: [
          'Jeżeli dane zmieniają się raz na kwartał, wgraj plik do projektu i gotowe. Jeżeli dwa systemy mają się po prostu synchronizować co noc, zwykła integracja przez API będzie prostsza i tańsza. MCP przydaje się wtedy, gdy to AI ma decydować, po co i kiedy sięgnąć.',
        ],
      },
      {
        h2: 'Na co uważać',
        paragraphs: [
          'Serwer MCP to program, który dostaje dostęp do Twoich danych. Oficjalna dokumentacja ostrzega, że złośliwy serwer uruchomiony lokalnie może wykonywać polecenia z takimi uprawnieniami, jakie ma aplikacja AI. Instaluj więc tylko te ze sprawdzonego źródła.',
          'Zaczynaj od dostępu tylko do odczytu. Zapis i usuwanie dodaj osobno, z potwierdzeniem przez człowieka, i zadbaj o dziennik tego, co agent zrobił.',
        ],
      },
    ],
    takeaways: [
      'MCP to wspólny standard łączenia AI z programami.',
      'Serwer MCP to mały program, który udostępnia AI konkretne czynności.',
      'Najpierw sprawdź gotowe połączenia, dopiero potem buduj własne.',
      'Zacznij od odczytu i instaluj tylko to, czemu ufasz.',
    ],
    faq: [
      { q: 'Czy MCP działa tylko z Claude?', a: 'Nie. To otwarty standard i obsługują go różne aplikacje AI, w tym Codex.' },
      { q: 'Czym MCP różni się od API?', a: 'API to sposób, w jaki programy rozmawiają ze sobą. Serwer MCP zwykle korzysta z API pod spodem i opisuje je tak, żeby model AI wiedział, co może zrobić i kiedy.' },
    ],
    related: [
      { label: 'Automatyzacja procesów z AI', href: '/uslugi/automatyzacja-procesow-ai' },
      { label: 'Jak stworzyć agenta AI krok po kroku', href: '/akademia/jak-stworzyc-agenta-ai' },
    ],
    sources: [
      { label: 'Ogłoszenie MCP (Anthropic, 25.11.2024)', href: 'https://www.anthropic.com/news/model-context-protocol' },
      { label: 'MCP w Agentic AI Foundation (blog MCP)', href: 'https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/' },
      { label: 'Dokumentacja Model Context Protocol', href: 'https://modelcontextprotocol.io' },
    ],
  },
  {
    slug: 'dane-firmy-w-czacie-ai',
    number: 9,
    track: 'claude-codex',
    updated: SPRAWDZONE,
    title: 'Czego nie wklejać do czatu AI: dane firmy i klientów',
    metaTitle: 'Czego nie wklejać do ChatGPT i Claude? Dane firmy a AI',
    metaDescription:
      'Jakich danych nie wklejać do Claude i ChatGPT, które ustawienia prywatności sprawdzić i jak napisać zasady korzystania z AI na jedną stronę.',
    lead: 'Większość wpadek z AI w firmie to zwykłe „wkleiłem, bo było szybciej”. Da się temu zapobiec jedną kartką zasad i dwoma ustawieniami.',
    sections: [
      {
        h2: 'Lista rzeczy, które zostają poza czatem',
        paragraphs: ['Bez względu na narzędzie i plan nie wklejaj:'],
        list: [
          'haseł, kluczy API, kodów jednorazowych i danych kart,',
          'numerów PESEL, skanów dowodów, danych o zdrowiu,',
          'baz klientów z nazwiskami i telefonami,',
          'umów objętych poufnością, jeśli umowa nie pozwala przekazywać ich dostawcom.',
        ],
      },
      {
        h2: 'Konto prywatne a firmowe',
        paragraphs: [
          'Na kontach dla osób prywatnych rozmowy mogą być używane do ulepszania modeli, dopóki tego nie wyłączysz. W Claude dotyczy to także planów Pro i Max, a opcja nazywa się „Help improve our AI models”. Po jej wyłączeniu rozmowy są przechowywane do 30 dni w systemach dostawcy, a przy włączonej nawet do 5 lat w formie pozbawionej danych identyfikujących.',
          'Na planach firmowych Claude domyślnie nie trenuje na danych klientów. Jeśli więc z AI korzysta kilka osób w firmie, plan zespołowy jest rozsądniejszy niż pięć prywatnych kont, nad którymi nikt nie panuje. W ChatGPT jest podobnie: na kontach osobistych wyłączasz „Improve the model for everyone” w Data controls, a plany Business i Enterprise domyślnie nie trenują na Twoich danych.',
        ],
      },
      {
        h2: 'Jak pracować na prawdziwej sprawie bez prawdziwych danych',
        paragraphs: [
          'Zamień nazwiska na „Klient A”, a kwoty na przybliżone, jeśli dokładne nie są potrzebne. AI tak samo dobrze napisze odpowiedź na reklamację pana Klienta A. Prawdziwe dane wstawisz sam na końcu.',
          'Samo usunięcie nazwiska nie zawsze wystarczy. „Jedyny dentysta w małej miejscowości” to nadal konkretna osoba.',
        ],
      },
      {
        h2: 'Zasady na jedną stronę',
        paragraphs: ['Długiego regulaminu nikt nie przeczyta. Taką kartkę tak. Przy danych osobowych skonsultuj ją z osobą, która zajmuje się u Was RODO.'],
        prompt: {
          label: 'Wzór zasad dla zespołu',
          text: `Zasady korzystania z AI w [nazwa firmy]

1. Używamy tylko: [narzędzie i plan]. Prywatnych kont nie używamy do spraw firmy.
2. Nie wklejamy: haseł, danych osobowych, danych o zdrowiu, umów poufnych.
3. Nazwiska i numery zamieniamy na oznaczenia (Klient A).
4. Wszystko, co idzie do klienta albo urzędu, czyta najpierw człowiek.
5. Liczby, daty i przepisy sprawdzamy w źródle.
6. Nowe narzędzie albo dostęp do systemu zatwierdza: [osoba].
7. Pomyłkę zgłaszamy od razu do: [osoba]. Bez szukania winnych.`,
        },
      },
    ],
    takeaways: [
      'Haseł, danych osobowych i poufnych umów nie wklejasz do czatu.',
      'Na prywatnym koncie wyłącz użycie rozmów do ulepszania modeli.',
      'Dla kilku osób wybierz plan firmowy.',
      'Jedna strona zasad działa lepiej niż regulamin, którego nikt nie czyta.',
    ],
    faq: [
      { q: 'Wkleiłem coś, czego nie powinienem. Co teraz?', a: 'Usuń rozmowę i zapisz, co i kiedy trafiło do narzędzia. Hasło lub klucz zmień od razu. Jeśli chodziło o dane osobowe, zgłoś to osobie odpowiedzialnej za RODO, bo o dalszych krokach decyduje się na podstawie ryzyka.' },
      { q: 'Czy płatny plan prywatny załatwia sprawę?', a: 'Sam z siebie nie. W Claude Pro nadal trzeba wyłączyć użycie rozmów do trenowania. O zasadach decyduje rodzaj konta i ustawienia, nie sama opłata.' },
    ],
    related: [
      { label: 'RODO a chatbot i voicebot', href: '/blog/rodo-a-chatbot-i-voicebot' },
      { label: 'AI Act a chatboty', href: '/blog/ai-act-chatboty-obowiazki' },
    ],
    sources: [
      { label: 'Jak długo Anthropic przechowuje dane', href: 'https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-personal-data' },
      { label: 'Wiersz „Model training” w cenniku Claude', href: 'https://claude.com/pricing' },
      { label: 'Ustawienia danych w ChatGPT', href: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt' },
      { label: 'Użycie danych w Claude Code', href: 'https://code.claude.com/docs/en/data-usage' },
    ],
  },
];
