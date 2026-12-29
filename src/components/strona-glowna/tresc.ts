// Treść strony głównej (przepisana 12.2026 na podstawie tego, co firma
// faktycznie zbudowała; fakty sprawdzone w repozytoriach 10.12.2026).
// OpenClaw pojawia się tylko przy ClawLabs. Nie dopisuj funkcji, których nie ma w kodzie.
// FAQ zasila też dane strukturalne FAQPage w page.tsx.

import { siWhatsapp, siTelegram, siDiscord, siGooglemessages, siSignal, siMatrix, siMattermost, siLine, siImessage } from 'simple-icons';

export const MENU = [
  { label: 'Start', ariaLabel: 'Przejdź do sekcji start', link: '#start' },
  { label: 'Usługi', ariaLabel: 'Zobacz nasze usługi', link: '#uslugi' },
  { label: 'Realizacje', ariaLabel: 'Zobacz nasze wdrożenia', link: '#realizacje' },
  { label: 'Współpraca', ariaLabel: 'Zobacz, jak wygląda współpraca', link: '#wspolpraca' },
  { label: 'O nas', ariaLabel: 'Dowiedz się więcej o nas', link: '#o-nas' },
  { label: 'Cennik', ariaLabel: 'Zobacz orientacyjne koszty wdrożenia', link: '/cennik' },
  { label: 'Kalkulator ROI', ariaLabel: 'Oblicz ROI automatyzacji', link: '/kalkulator' },
  { label: 'Świat AI', ariaLabel: 'Przejdź do newsów AI', link: '/swiat-ai' },
  { label: 'Kontakt', ariaLabel: 'Skontaktuj się z nami', link: '#kontakt' },
  { label: 'FAQ', ariaLabel: 'Częste pytania', link: '#faq' },
];

export const SOCIAL = [
  { label: 'X (Twitter)', link: 'https://x.com/InfinityTech_PL' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/company/infinitytechgroup/?viewAsMember=true' },
  { label: 'Email', link: 'mailto:contact@infinityteam.io' },
];

export const HERO = {
  podtytul: 'Budujemy w Polsce · wdrażamy w prawdziwych firmach',
  lead: 'Budujemy agentów AI i aplikacje, które odbierają telefony, obsługują faktury z KSeF i przygotowują dokumenty kadrowe oraz raporty z Excela. Zaczynamy od jednego procesu.',
  cta: 'Napisz w sprawie konsultacji',
  ctaDrugie: 'Dowiedz się więcej',
  motto: 'Automatyzujemy procesy, aby Twój biznes mógł rosnąć bez granic.',
  miejsce: 'Zamość · Polska',
  demoUrl: 'https://www.asystenciglosowi.xyz',
};

export const STATYSTYKI = [
  { wartosc: '8,4%', opis: 'badanych firm w Polsce z co najmniej 10 pracującymi korzystało z AI', zrodlo: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2' },
  { wartosc: '8', opis: 'produktów i projektów, które pokazujemy z nazwy' },
  { wartosc: '2-4 tyg.', opis: 'do pierwszego działającego agenta, przy małym zakresie' },
  { wartosc: '24/7', opis: 'agent odbiera telefony i wiadomości także w nocy' },
];

export const USLUGI = [
  {
    tytul: 'Agenci głosowi',
    etykieta: 'Voice AI',
    opis: 'Asystent, który odbiera telefon o każdej porze i mówi po polsku naturalnym głosem. Umawia terminy, sprawdza dane w Waszych systemach, spisuje zgłoszenia. Czego nie powinien ruszać, oddaje człowiekowi. Pięć przykładowych infolinii (przewoźnik, przychodnia, nieruchomości, salon, urząd) przetestujesz w przeglądarce na asystenciglosowi.xyz.',
    href: '/uslugi/agent-glosowy-ai',
  },
  {
    tytul: 'Agenci wielokanałowi',
    etykieta: 'Omnichannel',
    opis: 'Jeden agent, który odpisuje tam, gdzie piszą klienci i zespół: WhatsApp, Slack, Microsoft Teams, Telegram, Discord, Signal, Google Chat, Matrix, Mattermost, LINE, iMessage albo czat na stronie. Wiedzę bierze z jednej bazy, więc odpowiedź jest ta sama bez względu na kanał. Na tym działa nasza platforma ClawLabs, gdzie do wyboru jest 13 kanałów.',
    href: '/uslugi/chatbot-ai',
  },
  {
    tytul: 'Faktury, raporty i dokumenty',
    etykieta: 'Automatyzacja',
    opis: 'Faktury z KSeF ułożone w paczkę przelewów do wgrania w banku. Miesięczne pliki XLS z systemu biletowego zamienione w raport, który prezes czyta codziennie. Dokumenty kadrowe, terminy ZUS i PIT. Program robi powtarzalną część, a decyzje o pieniądzach i ludziach zostają przy człowieku.',
    href: '/uslugi/automatyzacja-procesow-ai',
  },
  {
    tytul: 'Systemy wieloagentowe',
    etykieta: 'Multi-agent',
    opis: 'Jeden agent odbiera zgłoszenie, drugi szuka w dokumentach, trzeci liczy, czwarty pisze odpowiedź albo zakłada sprawę w CRM. Nad nimi koordynator, który dzieli pracę i sprawdza wynik, zanim cokolwiek wyjdzie do klienta. Tak da się zautomatyzować cały proces, a nie jedną rozmowę. Każdy agent ma tylko te uprawnienia, których potrzebuje, a każdy krok zostaje w logu.',
    href: '/uslugi/automatyzacja-procesow-ai',
  },
  {
    tytul: 'Aplikacje na miarę',
    etykieta: 'Web · mobile · desktop',
    opis: 'Czasem gotowe narzędzie nie pasuje i trzeba napisać własne. Robimy panele analityczne w przeglądarce, aplikacje mobilne na iOS i Androida (React Native, Expo), aplikacje desktopowe (Electron) i integracje z Waszymi systemami, w tym płatności przez Stripe. AI wchodzi tam, gdzie ma sens, a nie wszędzie.',
    href: '/uslugi/automatyzacja-procesow-ai',
  },
] as { tytul: string; etykieta: string; plakietka?: string; opis: string; href: string }[];

export const SKROTY = [
  { label: 'Automatyzacja HR i kadr', href: '/uslugi/automatyzacja-hr' },
  { label: 'Automatyzacja obsługi klienta', href: '/uslugi/automatyzacja-obslugi-klienta' },
  { label: 'Voicebot dla przychodni', href: '/branze/voicebot-dla-przychodni' },
  { label: 'Voicebot dla transportu', href: '/branze/voicebot-dla-transportu' },
  { label: 'Voicebot dla salonów', href: '/branze/voicebot-dla-salonow' },
  { label: 'AI w rekrutacji', href: '/branze/ai-w-rekrutacji' },
  { label: 'AI w administracji', href: '/branze/ai-dla-administracji' },
  { label: 'Voicebot dla wodociągów', href: '/branze/voicebot-dla-wodociagow' },
  { label: 'Chatbot dla sklepu internetowego', href: '/branze/chatbot-dla-sklepu-internetowego' },
  { label: 'Voicebot dla restauracji', href: '/branze/voicebot-dla-gastronomii' },
  { label: 'AI dla kancelarii', href: '/branze/ai-dla-kancelarii' },
  { label: 'Voicebot dla biur nieruchomości', href: '/branze/voicebot-dla-nieruchomosci' },
  { label: 'Voicebot dla hotelu', href: '/branze/voicebot-dla-hotelu' },
  { label: 'Wszystkie branże', href: '/branze' },
  { label: 'Szkolenia AI dla firm', href: '/szkolenia' },
  { label: 'Akademia AI: kurs Claude i Codex', href: '/akademia' },
];

// Zastosowania AI, o które firmy pytają najczęściej (frazy z wyszukiwarki
// i raportów o wdrożeniach AI w Polsce, 2026). Wszystko z tej listy
// da się zbudować z klocków, które mamy już na produkcji.
export const ZASTOSOWANIA = [
  { tytul: 'Obsługa klienta 24/7', tresc: 'Chatbot i voicebot odpowiadają na powtarzalne pytania, umawiają wizyty, przyjmują reklamacje. Trudniejsze sprawy trafiają do człowieka razem z całą historią rozmowy.' },
  { tytul: 'Faktury, KSeF i księgowość', tresc: 'Odczyt faktur i paragonów, dopasowanie płatności, przypomnienia o zaległościach, paczki przelewów do banku. Księgowa sprawdza wyjątki, a nie każdy dokument.' },
  { tytul: 'Obieg dokumentów i OCR', tresc: 'Umowy, wnioski, skany i maile czytane automatycznie. Agent wyciąga dane do systemu, nadaje kategorię i kieruje do właściwej osoby.' },
  { tytul: 'Sprzedaż i CRM', tresc: 'Kwalifikacja leadów, szkice ofert, notatki po rozmowie wpisane do CRM, follow-up wysłany na czas. Handlowiec dostaje gotową listę, do kogo zadzwonić.' },
  { tytul: 'Asystent wiedzy dla zespołu', tresc: 'Pytanie na Slacku albo w Teams i odpowiedź z Waszych procedur, instrukcji i umów, ze wskazaniem dokumentu. Nowa osoba nie musi pytać wszystkich o wszystko.' },
  { tytul: 'Raporty i analiza danych', tresc: 'Excel, eksport z ERP albo baza danych zamienione w raport, który sam się odświeża. Pytanie zadajesz po polsku, a liczby liczy program, nie model.' },
  { tytul: 'HR, kadry i rekrutacja', tresc: 'Selekcja CV, umawianie rozmów, onboarding, pytania z prawa pracy, dokumenty kadrowe i terminy ZUS. Na tym działa nasza Janina.' },
  { tytul: 'Poczta i zgłoszenia', tresc: 'Agent czyta skrzynkę, streszcza maile, odpowiada na proste, zakłada zgłoszenia w helpdesku i pilnuje, żeby nic nie przeleżało tygodnia.' },
  { tytul: 'Spotkania i notatki', tresc: 'Transkrypcja rozmów i spotkań, podsumowanie, lista zadań z nazwiskami i terminami, wysłana do uczestników albo wpisana do narzędzia.' },
  { tytul: 'Marketing i treści', tresc: 'Opisy produktów, posty, newslettery i artykuły w Waszym stylu, a do tego widoczność w wyszukiwarkach i w odpowiedziach ChatGPT czy Perplexity.' },
  { tytul: 'Integracje i API', tresc: 'Agent łączy się z ERP, CRM, sklepem, bankiem, kalendarzem albo własną bazą przez API lub MCP. Bez przepisywania danych między systemami.' },
  { tytul: 'AI u Was, nie w chmurze', tresc: 'Dla danych, które nie mogą wyjść z firmy: lokalny model (Bielik, Llama) na Waszym serwerze albo komputerze, z tymi samymi agentami na wierzchu.' },
];

export const REALIZACJE = [
  {
    id: 'realizacja-pgzk-jasiel',
    sektor: 'Transport · PGZK-Jasiel',
    wynik: 'Z dnia do kilku minut',
    wynikOpis: 'przypisywanie kursów do linii',
    tytul: 'Analiza przychodów z kursów dla przewoźnika',
    opis: 'Prezes sam wgrywa miesięczne raporty XLS z systemu biletowego i widzi sieć, linię i kurs: pasażerów, kilometry, liczbę kursów, przychód na kilometr. Do tego bilety imienne policzone według gmin i lista kursów, które odstają od własnej normy. Parser znosi przesunięte kolumny, kilka wersji rozkładu w jednym pliku i pomieszane kwoty netto i brutto. Działa na produkcji od listopada 2026.',
    tagi: ['Produkcja', 'Raporty XLS', 'Bez AI, i dobrze'],
    link: '/branze/program-dla-przewoznikow-autobusowych',
    linkEtykieta: 'Zobacz program dla przewoźników',
  },
  {
    sektor: 'Transport · dema dla przewoźników',
    tytul: 'Rentowność linii, paliwo, GPS i „Zapytaj AI”',
    opis: 'Ta sama aplikacja rozbudowana na pokazy dla kolejnych przewoźników. Liczy zysk i stratę na linii po wpisaniu kosztu wozokilometra, wyłapuje tankowania ponad pojemność baku i jazdę bez kursu, odtwarza dzień z telematyki i symuluje, co da zawieszenie kursu. Asystent AI (Claude) odpowiada na pytania, ale liczby bierze z obliczeń aplikacji. To dema na danych przykładowych, nie wdrożenie u klienta.',
    tagi: ['Demo', 'Claude', 'Analiza floty'],
  },
  {
    sektor: 'Finanse · InvoPay.pl',
    tytul: 'Od faktury z KSeF do paczki przelewów',
    opis: 'Aplikacja pobiera faktury kosztowe z KSeF, porządkuje je i przed zapłatą ostrzega: nowe konto dostawcy, duplikat, faktura już opłacona. Po akceptacji człowieka tworzy plik przelewów w formacie jedenastu polskich banków. Przelewu sama nie wyśle i nie ma wysyłać. Do tego listy płac, ZUS, podatki i asystent AI, z którym można też porozmawiać głosem.',
    tagi: ['KSeF', '11 banków', 'Stripe'],
    link: 'https://invopay.pl',
    linkEtykieta: 'Zobacz invopay.pl',
  },
  {
    sektor: 'Kadry i płace · Superkadrowa.pl',
    tytul: 'Janina, wirtualna kadrowa',
    opis: 'Rozmawia na czacie albo głosem i przy odpowiedzi podaje artykuł, z którego ją wzięła, oraz to, czy przepis jest w mocy. Liczy urlopy, nadgodziny i ekwiwalent, przygotowuje świadectwa i wypowiedzenia w PDF, pilnuje terminów ZUS, PIT i PFRON. W bazie ma ponad 40 aktów prawnych i ponad 900 dokumentów, w tym orzecznictwo SN.',
    tagi: ['Prawo pracy', 'Głos i czat', 'Źródło przy odpowiedzi'],
    link: 'https://superkadrowa.pl',
    linkEtykieta: 'Zobacz Superkadrową',
  },
  {
    sektor: 'Rolnictwo · AgriClaw',
    tytul: 'Cyfrowy agronom w telefonie',
    opis: 'Rolnik zaznacza pole na mapie albo wpisuje numer działki, a codziennie rano dostaje rady z uzasadnieniem: okno oprysku, przymrozek, presja chorób. Pod spodem są zdjęcia satelitarne Sentinel (przy chmurach radar), wilgotność gleby z NASA i prognozy pogody. Chorobę rozpozna ze zdjęcia liścia, sprawdzi środek w rejestrze i poprowadzi e-księgę zabiegów. Publiczna beta, bezpłatna dla pierwszych 100 gospodarstw.',
    tagi: ['Satelity', 'Diagnoza ze zdjęcia', 'Beta'],
    link: 'https://agripol.xyz',
    linkEtykieta: 'Zobacz AgriClaw',
  },
  {
    sektor: 'Platforma · ClawLabs',
    tytul: 'Własny agent AI w chmurze UE',
    opis: 'Platforma na otwartym silniku OpenClaw, żeby nikt nie musiał sam stawiać serwera i Dockera. Każdy agent dostaje osobną maszynę w UE, odpisuje w jednym z 13 kanałów, od WhatsAppa po Slacka i Teams, i działa na jednym z ponad 35 modeli (Claude, GPT, Gemini, MiniMax i kolejne) albo na Waszym kluczu API. Rozliczenie przez Stripe, za zużycie albo w kredytach. Jest też wersja na komputer z polskim modelem Bielik uruchamianym lokalnie.',
    tagi: ['OpenClaw', '13 kanałów', 'Hosting w UE'],
    link: 'https://clawlabs.pro',
    linkEtykieta: 'Odwiedź clawlabs.pro',
  },
  {
    sektor: 'Usługi lokalne · Zleć Mi To',
    tytul: 'Zlecenie dla fachowca opisane w rozmowie',
    opis: 'Zamiast formularza jest asystentka Ada. Piszesz albo mówisz, co trzeba zrobić, a ona dopytuje o resztę i przypisuje sprawę do jednej z ponad 800 usług. Bez zakładania konta i za darmo dla klienta. Firmy z okolicy logują się bez hasła, a jak nikt nie odpowie w cztery godziny, zlecenie idzie dalej.',
    tagi: ['Asystentka Ada', 'Głos w przeglądarce', 'Usługi lokalne'],
    link: 'https://zlecmi.to',
    linkEtykieta: 'Zobacz zlecmi.to',
  },
  {
    sektor: 'Głos · Asystenci Głosowi',
    tytul: 'Infolinie, z którymi porozmawiasz w przeglądarce',
    opis: 'Pięć asystentów dla różnych branż: przewoźnik, przychodnia, nieruchomości, salon, urząd. Każdy mówi, że jest AI. Osobno zbudowaliśmy asystenta rozkładu jazdy na publicznych danych regionalnego przewoźnika: 276 kursów, godziny czytane słownie i brane z wyszukiwarki w rozkładzie, nie z pamięci modelu.',
    tagi: ['ElevenLabs', 'Demo', 'Polski głos'],
    link: 'https://www.asystenciglosowi.xyz',
    linkEtykieta: 'Porozmawiaj z asystentem',
  },
] as { id?: string; wynik?: string; wynikOpis?: string; sektor: string; tytul: string; opis: string; tagi: string[]; link?: string; linkEtykieta?: string }[];

export const WYROZNIKI = [
  { tytul: 'Sami z tego korzystamy', tresc: 'Nie odsprzedajemy cudzego oprogramowania. ClawLabs, Superkadrowa, AgriClaw i Zleć Mi To to nasze produkty i na nich sprawdzamy rzeczy, zanim zaproponujemy je klientom.' },
  { tytul: 'Rozmawiasz z osobą, która to zbuduje', tresc: 'Nie ma warstwy handlowców i „opiekunów projektu”. Na pierwszej rozmowie jest ktoś, kto rozumie Twój proces i potem faktycznie pisze ten kod.' },
  { tytul: 'Twoje dane zostają w Europie', tresc: 'Hosting w Polsce albo w chmurze UE, osobna instancja dla każdego klienta, RODO. Jeśli dane są wrażliwe, agent może działać na Waszym kluczu API albo na polskim modelu Bielik uruchomionym u Was.' },
  { tytul: 'AI nie zgaduje', tresc: 'Godziny odjazdu bierze z rozkładu, kwoty z obliczeń aplikacji, przepisy z bazy z numerem artykułu, a do modelu trafiają wyniki, nie całe pliki. Jak czegoś nie ma w danych, agent ma powiedzieć, że nie wie. Odmowa jest lepsza niż ładnie brzmiąca pomyłka.' },
  { tytul: 'Wycena po audycie, nie z cennika', tresc: 'Zaczynamy od mapy procesów i policzenia, co się faktycznie zwróci. Jeśli automatyzacja nie ma sensu, powiemy to wprost. Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje.' },
  { tytul: 'Wdrożenie w tygodniach', tresc: 'Pierwszy działający agent zwykle w 2 do 4 tygodni przy mniejszym zakresie, od 1 do 3 miesięcy przy większych integracjach. Zaczynamy od jednego procesu, nie od rewolucji w całej firmie.' },
];

export const KIEDY_NIE = [
  'Nie każdy proces nadaje się pod agenta. Odradzamy start, gdy powtarzalnych spraw jest niewiele, a każda wygląda inaczej. Gdy proces siedzi w głowie jednej osoby i nikt nie umie opisać go krok po kroku, najpierw trzeba go spisać, a to robota po Twojej stronie, nie po naszej. Gdy dane leżą w programie bez API i w segregatorach, koszt integracji potrafi przebić oszczędność. Wolimy powiedzieć to na pierwszej rozmowie, niż wystawić fakturę i zobaczyć się za pół roku.',
  'Sam agent też ma granice. Wie dokładnie tyle, ile mu damy, a jeśli czegoś nie ma w bazie wiedzy, ma powiedzieć, że nie wie, zamiast improwizować. Nie zastąpi też systemu, którego nie ma: jeśli terminy prowadzisz w zeszycie, agent najpierw potrzebuje kalendarza, do którego może pisać, i to jest osobny koszt. No i nie działa bezobsługowo. Przez pierwsze tygodnie ktoś po obu stronach musi czytać transkrypty rozmów i mówić, co poprawić.',
];

export const STOS = [
  { nazwa: 'Agenci AI', rola: 'LangGraph, OpenAI Agents SDK, Vercel AI SDK' },
  { nazwa: 'Wiedza z dokumentów', rola: 'LlamaIndex, wyszukiwanie w PostgreSQL' },
  { nazwa: 'Modele językowe', rola: 'Claude, GPT, Gemini lub lokalny Bielik' },
  { nazwa: 'Rozmowy głosowe', rola: 'ElevenLabs, OpenAI Realtime' },
  { nazwa: 'Aplikacje webowe', rola: 'Next.js, Nuxt, Angular' },
  { nazwa: 'Backend i API', rola: 'FastAPI, Django, NestJS' },
  { nazwa: 'Telefon i komputer', rola: 'React Native, Flutter, Electron' },
  { nazwa: 'Integracje firmowe', rola: 'CRM, KSeF, płatności Stripe' },
  { nazwa: 'Infrastruktura', rola: 'Vercel, Hetzner lub środowisko klienta' },
];

const SLACK_PATH = 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.124 2.521a2.528 2.528 0 0 1 2.52-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.52V8.834zm-1.271 0a2.528 2.528 0 0 1-2.521 2.521 2.528 2.528 0 0 1-2.521-2.521V2.522A2.528 2.528 0 0 1 15.166 0a2.528 2.528 0 0 1 2.521 2.522v6.312zm-2.521 10.124a2.528 2.528 0 0 1 2.521 2.52A2.528 2.528 0 0 1 15.166 24a2.528 2.528 0 0 1-2.521-2.522v-2.52h2.521zm0-1.271a2.528 2.528 0 0 1-2.521-2.521 2.528 2.528 0 0 1 2.521-2.521h6.312A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.521h-6.312z';
const MS_TEAMS_PATH = 'M20.47 7.37a2.26 2.26 0 1 0 0-4.52 2.26 2.26 0 0 0 0 4.52zm1.1 1.09h-4.6a1.09 1.09 0 0 0-1.09 1.09v5.46a3.4 3.4 0 0 0 3.4 3.4h.38a3.4 3.4 0 0 0 3.4-3.4V9.55a1.09 1.09 0 0 0-1.09-1.09h-.4zM13 6.25a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5zm-1.5 2.37h7A1.38 1.38 0 0 1 19.88 10v6.63A4.88 4.88 0 0 1 15 21.5h-2A4.88 4.88 0 0 1 8.12 16.63V10A1.38 1.38 0 0 1 9.5 8.62h2zm-5.25-1a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM2.09 9.1A1.09 1.09 0 0 0 1 10.19v4.56a3.16 3.16 0 0 0 3.16 3.16A3.12 3.12 0 0 0 6.65 17a5.85 5.85 0 0 1-.53-2.46V9.1z';
export const KANALY: { name: string; path: string }[] = [
  { name: 'WhatsApp', path: siWhatsapp.path },
  { name: 'Telegram', path: siTelegram.path },
  { name: 'Slack', path: SLACK_PATH },
  { name: 'MS Teams', path: MS_TEAMS_PATH },
  { name: 'Discord', path: siDiscord.path },
  { name: 'Google Chat', path: siGooglemessages.path },
  { name: 'Signal', path: siSignal.path },
  { name: 'Matrix', path: siMatrix.path },
  { name: 'Mattermost', path: siMattermost.path },
  { name: 'LINE', path: siLine.path },
  { name: 'iMessage', path: siImessage.path },
];

export const SILNIK_CECHY = [
  'Telefon, WhatsApp i czat na stronie, całą dobę',
  'Ponad 35 modeli (Claude, GPT, Gemini i inne), dobieranych do zadania i kosztu',
  'Kilku agentów w jednym procesie: każdy robi swoje, a koordynator pilnuje całości',
  'Głos po polsku (ElevenLabs), godziny czytane słownie',
  'Odpowiedzi z Twojej bazy wiedzy, ze wskazaniem źródła',
  'Przekazanie rozmowy człowiekowi, gdy agent nie ma pewności',
  'Hosting w Polsce albo w UE (RODO)',
];

export const TERMINAL_START = [
  'Inicjalizacja agenta...',
  'Baza wiedzy: rozkład jazdy przewoźnika...',
  'Narzędzie: wyszukiwanie odjazdów...',
  'Głos: ElevenLabs, polski...',
  'Agent aktywny, tryb 24/7',
];

export const TERMINAL_ROZMOWA = [
  { kto: 'pasażer', tekst: '„O której jest ostatni autobus nad morze?”', przygaszony: false },
  { kto: 'agent', tekst: 'wyszukuje w rozkładzie, nie w pamięci modelu', przygaszony: true },
  { kto: 'agent', tekst: 'podaje godzinę słownie i dni kursowania', przygaszony: false },
  { kto: 'agent', tekst: 'jak kursu nie ma, mówi wprost, że go nie ma', przygaszony: false },
];

export const KROKI = [
  { nazwa: 'Rozmowa', czas: '45 minut, bezpłatnie', co: 'Opowiadasz, co zżera Wam czas. Pytamy o liczby: ile telefonów dziennie, ile dokumentów w miesiącu, kto to dziś robi. Bez prezentacji i bez slajdów.', dostajesz: 'Wstępna opinia, czy AI ma tu sens. Także jeśli odpowiedź brzmi „nie”.' },
  { nazwa: 'Audyt procesu', czas: 'od 3 do 5 dni roboczych', co: 'Rozkładamy wybrany proces na kroki i sprawdzamy, co da się przejąć, a co musi zostać przy człowieku. Zaglądamy do systemów, z którymi agent ma się integrować, i sprawdzamy, czy w ogóle wypuszczają dane na zewnątrz. Od Was potrzebujemy jednej osoby, która zna proces, oraz materiałów: cennika, procedur i listy pytań, które klienci zadają naprawdę.', dostajesz: 'Mapa procesu, lista quick-winów i wyliczenie zwrotu na Waszych liczbach, nie na średniej rynkowej.' },
  { nazwa: 'Wycena i zakres', czas: 'od 2 do 3 dni', co: 'Dostajesz konkretną ofertę: co budujemy, w jakiej kolejności, ile to kosztuje i ile trwa. Zaczynamy od jednego procesu, nie od całej firmy naraz.', dostajesz: 'Oferta z widełkami, harmonogramem i jawnymi kosztami utrzymania.' },
  { nazwa: 'Budowa i testy', czas: 'od 2 do 4 tygodni', co: 'Budujemy agenta na Waszych danych i pokazujemy działającą wersję, zanim trafi do klientów. Wy testujecie i mówicie, co poprawić. Tu też ustalamy, czego agent nie rusza: które sprawy oddaje człowiekowi od razu i po czym ma poznać, że sobie nie radzi.', dostajesz: 'Działający agent w środowisku testowym plus scenariusze rozmów do akceptacji.' },
  { nazwa: 'Uruchomienie i opieka', czas: 'na bieżąco', co: 'Wypuszczamy agenta na produkcję. Najczęściej najpierw na części ruchu. Monitorujemy rozmowy, poprawiamy odpowiedzi i rozszerzamy zakres.', dostajesz: 'Wsparcie w abonamencie (od 249 zł netto miesięcznie) i raport z tego, co agent faktycznie załatwił, a czego nie.' },
];

export const FAQ = [
  { pytanie: 'Ile kosztuje wdrożenie AI?', odpowiedz: 'Wdrożenie agencyjne zaczyna się od 5 000 zł netto za mały zakres, na przykład chatbota na stronę albo prostego agenta głosowego. Przy większych integracjach wyceniamy po audycie, bo wcześniej byłoby to zgadywanie. Do tego dochodzi utrzymanie: 249, 499 albo 799 zł netto miesięcznie, zależnie od planu. Pierwsza rozmowa i audyt procesu nic nie kosztują.' },
  { pytanie: 'Czy budujecie agentów głosowych (voice AI)?', odpowiedz: 'Tak. Telefoniczny asystent AI odbiera połączenia całą dobę i rozmawia po polsku naturalnym głosem. Umawia terminy, sprawdza dane w Waszych systemach, odpowiada na pytania i spisuje zgłoszenia. Korzystamy z ElevenLabs i podpinamy agenta pod Waszą infolinię oraz bazę wiedzy. Jak to brzmi, sprawdzisz na asystenciglosowi.xyz: pięć przykładowych infolinii, z którymi rozmawiasz w przeglądarce.' },
  { pytanie: 'Czego agent głosowy nie zrobi?', odpowiedz: 'Nie poprowadzi negocjacji i nie odstąpi od procedury, bo nie ma od tego mandatu. Nie podejmie decyzji, za którą ktoś musi wziąć odpowiedzialność: reklamacji powyżej ustalonego progu, zmiany umowy, niczego z pieniędzmi. Gorzej radzi sobie z gwarą, mocnym akcentem i rozmową w hałasie. Z klientem, który jest naprawdę wściekły, też nie ma co eksperymentować. Takie rozmowy agent ma rozpoznać i oddać człowiekowi, i tak go ustawiamy.' },
  { pytanie: 'Kiedy automatyzacja się nie opłaca?', odpowiedz: 'Gdy powtarzalnych spraw jest mało, a każda wygląda inaczej. Gdy proces istnieje wyłącznie w głowie jednej osoby i nikt nie umie opisać go krok po kroku, bo wtedy najpierw trzeba go spisać, a to robota po Waszej stronie. Gdy dane siedzą w programie bez API i w segregatorach, koszt integracji potrafi przebić oszczędność. Mówimy o tym na pierwszej rozmowie, przed wyceną, nie po podpisaniu.' },
  { pytanie: 'Jak długo trwa wdrożenie?', odpowiedz: 'Mały zakres to zwykle od 2 do 4 tygodni. Większe integracje z ERP albo CRM to od 1 do 3 miesięcy. Najwięcej czasu zabiera nie pisanie kodu, tylko zebranie od Was wiedzy: cennika, procedur i prawdziwych pytań, które zadają klienci. Jeśli macie to już spisane, idzie szybciej.' },
  { pytanie: 'Co trzeba przygotować przed startem?', odpowiedz: 'Cztery rzeczy. Osobę po Waszej stronie, która zna proces i ma czas odpowiadać na pytania. Materiały, z których agent ma korzystać: cennik, procedury, FAQ, regulamin. Dostępy albo API do systemów, z którymi ma się integrować. I decyzję, co agent może załatwić sam, a co ma od razu przekazać człowiekowi. Ten ostatni punkt najczęściej się odkłada, i to na nim wdrożenia się rozjeżdżają.' },
  { pytanie: 'Czy moje dane są bezpieczne?', odpowiedz: 'Dane trzymamy na serwerach w Polsce albo w chmurze EU, zgodnie z RODO, a każdy klient ma osobną, izolowaną instancję. Podpisujemy umowę powierzenia. Treści rozmów nie idą na trenowanie cudzych modeli, a klucze API możecie przynieść własne.' },
  { pytanie: 'Co, jeśli agent czegoś nie wie albo się pomyli?', odpowiedz: 'Agent odpowiada z Waszej bazy wiedzy i podaje źródło. Kiedy nie znajdzie odpowiedzi, ma powiedzieć, że nie wie, i przekazać sprawę dalej, zamiast zgadywać. Tak działa Janina z Superkadrowej: przy każdej odpowiedzi podaje numer artykułu, więc kadrowa sprawdzi ją w kilka sekund. Pomyłki i tak się zdarzają, dlatego przez pierwsze tygodnie czytamy transkrypty rozmów i poprawiamy odpowiedzi. To siedzi w abonamencie, nie na osobnej fakturze.' },
  { pytanie: 'Czy klient pozna, że rozmawia z AI?', odpowiedz: 'Zwykle tak i nie ukrywamy tego. Agent przedstawia się jako asystent, bo udawanie człowieka kończy się źle: rozmówca orientuje się po drugim pytaniu i traci zaufanie nie do agenta, tylko do całej firmy. Głos ma brzmieć naturalnie po to, żeby dobrze się słuchało, nie po to, żeby kogoś nabrać.' },
  { pytanie: 'Jakie firmy obsługujecie?', odpowiedz: 'Od jednoosobowych działalności po średnie firmy. Najlepiej wychodzi to tam, gdzie jest dużo powtarzalnych rozmów albo dokumentów: transport, finanse i księgowość, kadry, rolnictwo, przychodnie, salony usługowe, usługi lokalne. Jeśli Wasz proces wymaga zgód albo certyfikacji, których nie mamy, powiemy o tym na pierwszej rozmowie zamiast obiecywać.' },
  { pytanie: 'Czy oferujecie wsparcie po wdrożeniu?', odpowiedz: 'Tak, w abonamencie. Starter kosztuje 249 zł netto miesięcznie, Standard 499 zł, Premium 799 zł. Każdy plan obejmuje monitoring jakości odpowiedzi, poprawki i aktualizacje bazy wiedzy, a różnice dotyczą czasu reakcji i tego, jak często rozwijamy scenariusze. Premium ma sens głównie wtedy, gdy agent odbiera telefony w nocy i w weekendy. Bez utrzymania agent po kilku miesiącach zaczyna mijać się z Waszą ofertą, więc nie sprzedajemy wdrożenia bez opieki.' },
  { pytanie: 'Czy mogę zintegrować AI z moim obecnym systemem?', odpowiedz: 'Jeśli system ma API albo eksport danych, prawie zawsze tak: KSeF, popularne CRM-y, Microsoft 365, Slack, Teams. Pliki XLS i CSV z programów bez API też da się wczytać, tak robimy to w analityce dla przewoźnika. Gorzej z programami, które nie wypuszczają danych na zewnątrz, i ze starymi systemami lokalnymi bez dokumentacji. Zostaje wtedy integracja przez pliki albo praca na kopii danych. Zawsze mówimy o tym przed wyceną, bo to zmienia koszt i termin.' },
  { pytanie: 'Czym różni się wdrożenie z Wami od ClawLabs?', odpowiedz: 'ClawLabs to nasz osobny produkt w abonamencie (aktualna cena jest na clawlabs.pro). Zakładacie agenta sami, konfigurujecie go i utrzymujecie po swojej stronie. Wdrożenie agencyjne zaczyna się od 5 000 zł netto i wtedy to my rozbieramy proces, budujemy, testujemy i pilnujemy jakości. Jeśli ktoś ma w firmie osobę techniczną i prosty przypadek, zwykle mówimy wprost: zacznijcie od ClawLabs, do nas wrócicie, gdy zrobi się skomplikowanie.' },
];
