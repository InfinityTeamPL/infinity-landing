// Treść strony głównej. Przeniesiona 1:1 z poprzedniej wersji page.tsx,
// z jednym wyjątkiem: „Doradztwo i wdrożenia” wypadło z usług, bo firma
// tego nie robi. FAQ zasila też dane strukturalne FAQPage w page.tsx.

import {
  siWhatsapp, siTelegram, siDiscord, siGooglemessages, siSignal,
  siMatrix, siLine, siMattermost, siNextcloud, siTwitch, siWechat,
  siImessage, siZalo,
} from 'simple-icons';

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
  lead: 'Budujemy agentów AI, głosowych i tekstowych, którzy przejmują powtarzalną robotę: odbieranie telefonów, dokumenty kadrowe, odpowiadanie klientom. Zaczynamy od jednego procesu i pokazujemy działającą wersję, zanim trafi do Twoich klientów.',
  cta: 'Umów konsultację',
  ctaDrugie: 'Dowiedz się więcej',
  motto: 'Automatyzujemy procesy, aby Twój biznes mógł rosnąć bez granic.',
  miejsce: 'Zamość · Polska',
  demoUrl: 'https://pks-gryfice-demo.vercel.app/',
};

export const STATYSTYKI = [
  { wartosc: '92%', opis: 'firm w Polsce nie korzysta jeszcze z AI (Eurostat 2025)' },
  { wartosc: '4', opis: 'własne produkty i wdrożenia, o których wolno nam mówić' },
  { wartosc: '2-4 tyg.', opis: 'do pierwszego działającego agenta, przy małym zakresie' },
  { wartosc: '24/7', opis: 'autonomiczna praca agentów AI' },
];

export const USLUGI = [
  {
    tytul: 'Agenci głosowi',
    etykieta: 'Voice AI',
    plakietka: 'Nowość',
    opis: 'Telefoniczni asystenci AI, którzy odbierają połączenia całą dobę i rozmawiają po polsku naturalnym głosem. Umawiają terminy, sprawdzają dane w Twoich systemach, odpowiadają na pytania i spisują zgłoszenia. Sprawy, których nie powinni ruszać sami, przekazują człowiekowi.',
    href: '/uslugi/agent-glosowy-ai',
  },
  {
    tytul: 'Agenci wielokanałowi',
    etykieta: 'Chat / omnichannel',
    opis: 'Agent AI wpięty w kanały, których już używasz: WhatsApp, Slack, Teams, Telegram, Discord i ponad dwadzieścia innych. Jedna baza wiedzy, więc odpowiedź jest ta sama niezależnie od tego, gdzie klient napisze. Osobna, izolowana instancja na serwerze w Polsce.',
    href: '/uslugi/chatbot-ai',
  },
  {
    tytul: 'Automatyzacja procesów',
    etykieta: 'Automatyzacja',
    opis: 'Agenci dla kadr i płac, rekrutacji, marketingu i sprzedaży. Selekcja CV, onboarding, dokumenty kadrowe, pilnowanie terminów ZUS i PIT, kwalifikacja leadów, follow-upy. Przejmują powtarzalną robotę, a decyzje o ludziach i pieniądzach zostają przy człowieku.',
    href: '/uslugi/automatyzacja-procesow-ai',
  },
];

export const SKROTY = [
  { label: 'Automatyzacja HR i kadr', href: '/uslugi/automatyzacja-hr' },
  { label: 'Automatyzacja obsługi klienta', href: '/uslugi/automatyzacja-obslugi-klienta' },
  { label: 'Voicebot dla przychodni', href: '/branze/voicebot-dla-przychodni' },
  { label: 'Voicebot dla transportu', href: '/branze/voicebot-dla-transportu' },
  { label: 'Voicebot dla salonów', href: '/branze/voicebot-dla-salonow' },
  { label: 'AI w rekrutacji', href: '/branze/ai-w-rekrutacji' },
  { label: 'AI w administracji', href: '/branze/ai-dla-administracji' },
  { label: 'Chatbot dla sklepu internetowego', href: '/branze/chatbot-dla-sklepu-internetowego' },
  { label: 'Voicebot dla restauracji', href: '/branze/voicebot-dla-gastronomii' },
  { label: 'AI dla kancelarii', href: '/branze/ai-dla-kancelarii' },
  { label: 'Voicebot dla biur nieruchomości', href: '/branze/voicebot-dla-nieruchomosci' },
  { label: 'Voicebot dla hotelu', href: '/branze/voicebot-dla-hotelu' },
  { label: 'Wszystkie branże', href: '/branze' },
  { label: 'Akademia Głosowa: bezpłatny kurs', href: '/akademia' },
];

export const REALIZACJE = [
  {
    sektor: 'Transport · nasze demo na danych PKS Gryfice',
    tytul: 'Asystent głosowy z rozkładem jazdy',
    opis: 'To nasza prezentacja techniczna na publicznych danych rozkładowych, nie wdrożenie u klienta. Agent odpowiada na pytania o odjazdy z 6 przystanków (276 kursów): kierunki, godziny, dni kursowania. Jak czegoś nie ma w rozkładzie, mówi, że nie ma, zamiast zgadywać. Możesz z nim porozmawiać w przeglądarce i sam sprawdzić, gdzie się gubi.',
    tagi: ['Voice AI', 'ElevenLabs', 'Nasze demo'],
    link: 'https://pks-gryfice-demo.vercel.app/',
    linkEtykieta: 'Porozmawiaj z demo',
  },
  {
    sektor: 'Kadry i płace · Superkadrowa',
    tytul: 'Janina: wirtualna kadrowa AI',
    opis: 'Zna Kodeks pracy i odpowiada głosem lub na czacie, zawsze z cytatem konkretnego artykułu. Baza: 40+ aktów prawnych, 900+ dokumentów, orzecznictwo SN i wzory pism. Generuje dokumenty kadrowe i pilnuje terminów ZUS/PIT.',
    tagi: ['Wertykał HR', 'Baza prawa pracy', 'Demo głosowe'],
    link: 'https://superkadrowa.vercel.app',
    linkEtykieta: 'Zobacz Superkadrową',
  },
  {
    sektor: 'Platforma · ClawLabs',
    tytul: 'Agenci AI w chmurze, gotowi w ~60 sekund',
    opis: 'Nasza platforma hostingu agentów na frameworku OpenClaw: osobny, izolowany serwer dla każdego agenta, 13 kanałów komunikacji, 35+ modeli AI do wyboru i własne klucze API. W chmurze EU albo na Waszym serwerze. Produkt self-serve za 399 zł miesięcznie, konfigurujecie go sami.',
    tagi: ['Produkt SaaS', 'OpenClaw', 'Hosting EU'],
    link: 'https://clawlabs.pro',
    linkEtykieta: 'Odwiedź clawlabs.pro',
  },
  {
    sektor: 'AgroTech',
    tytul: 'Aplikacja AI dla rolnictwa',
    opis: 'Aplikacja pisana pod jedno gospodarstwo: zbiera dane, porządkuje je i podpowiada decyzje na co dzień. Działa na produkcji i rozwijamy ją dalej razem z klientem. Nazwy nie podajemy.',
    tagi: ['Aplikacja na miarę', 'Wdrożenie produkcyjne'],
  },
] as { sektor: string; tytul: string; opis: string; tagi: string[]; link?: string; linkEtykieta?: string }[];

export const WYROZNIKI = [
  { tytul: 'Sami tego używamy', tresc: 'Nie sprzedajemy cudzego oprogramowania. Zbudowaliśmy własną platformę ClawLabs i wirtualną kadrową Janinę. Te same narzędzia, które wdrażamy u klientów, działają u nas na produkcji.' },
  { tytul: 'Rozmawiasz z osobą, która to zbuduje', tresc: 'Nie ma warstwy handlowców i „opiekunów projektu”. Na pierwszej rozmowie jest ktoś, kto rozumie Twój proces i potem faktycznie pisze ten kod.' },
  { tytul: 'Twoje dane zostają w Europie', tresc: 'Hosting w Polsce lub w chmurze EU, izolowana instancja dla każdego klienta, zgodność z RODO. Nic nie ląduje w cudzych modelach, a klucze API możesz przynieść własne.' },
  { tytul: 'Wycena po audycie, nie z cennika', tresc: 'Zaczynamy od mapy procesów i policzenia, co realnie się zwróci. Jeśli automatyzacja nie ma sensu, powiemy to wprost. Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje.' },
  { tytul: 'Bez uwiązania na lata', tresc: 'Budujemy na otwartym frameworku OpenClaw. Kod i konfiguracja są Twoje, agenta możesz hostować u siebie. Rezygnacja nie oznacza utraty tego, za co zapłaciłeś.' },
  { tytul: 'Wdrożenie w tygodniach', tresc: 'Pierwszy działający agent zwykle w 2 do 4 tygodni przy mniejszym zakresie, od 1 do 3 miesięcy przy większych integracjach. Zaczynamy od jednego procesu, nie od rewolucji w całej firmie.' },
];

export const KIEDY_NIE = [
  'Nie każdy proces nadaje się pod agenta. Odradzamy start, gdy powtarzalnych spraw jest niewiele, a każda wygląda inaczej. Gdy proces siedzi w głowie jednej osoby i nikt nie umie opisać go krok po kroku, najpierw trzeba go spisać, a to robota po Twojej stronie, nie po naszej. Gdy dane leżą w programie bez API i w segregatorach, koszt integracji potrafi przebić oszczędność. Wolimy powiedzieć to na pierwszej rozmowie, niż wystawić fakturę i zobaczyć się za pół roku.',
  'Sam agent też ma granice. Wie dokładnie tyle, ile mu damy, a jeśli czegoś nie ma w bazie wiedzy, ma powiedzieć, że nie wie, zamiast improwizować. Nie zastąpi też systemu, którego nie ma: jeśli terminy prowadzisz w zeszycie, agent najpierw potrzebuje kalendarza, do którego może pisać, i to jest osobny koszt. No i nie działa bezobsługowo. Przez pierwsze tygodnie ktoś po obu stronach musi czytać transkrypty rozmów i mówić, co poprawić.',
];

export const STOS = [
  { nazwa: 'OpenClaw', rola: 'AI Agent Framework' },
  { nazwa: 'Hetzner', rola: 'Cloud Infrastructure' },
  { nazwa: 'Stripe', rola: 'Payments' },
  { nazwa: 'Vercel', rola: 'Hosting & Deploy' },
  { nazwa: 'ElevenLabs', rola: 'Voice AI' },
];

const SLACK_PATH = 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.124 2.521a2.528 2.528 0 0 1 2.52-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.52V8.834zm-1.271 0a2.528 2.528 0 0 1-2.521 2.521 2.528 2.528 0 0 1-2.521-2.521V2.522A2.528 2.528 0 0 1 15.166 0a2.528 2.528 0 0 1 2.521 2.522v6.312zm-2.521 10.124a2.528 2.528 0 0 1 2.521 2.52A2.528 2.528 0 0 1 15.166 24a2.528 2.528 0 0 1-2.521-2.522v-2.52h2.521zm0-1.271a2.528 2.528 0 0 1-2.521-2.521 2.528 2.528 0 0 1 2.521-2.521h6.312A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.521h-6.312z';
const MS_TEAMS_PATH = 'M20.47 7.37a2.26 2.26 0 1 0 0-4.52 2.26 2.26 0 0 0 0 4.52zm1.1 1.09h-4.6a1.09 1.09 0 0 0-1.09 1.09v5.46a3.4 3.4 0 0 0 3.4 3.4h.38a3.4 3.4 0 0 0 3.4-3.4V9.55a1.09 1.09 0 0 0-1.09-1.09h-.4zM13 6.25a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5zm-1.5 2.37h7A1.38 1.38 0 0 1 19.88 10v6.63A4.88 4.88 0 0 1 15 21.5h-2A4.88 4.88 0 0 1 8.12 16.63V10A1.38 1.38 0 0 1 9.5 8.62h2zm-5.25-1a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM2.09 9.1A1.09 1.09 0 0 0 1 10.19v4.56a3.16 3.16 0 0 0 3.16 3.16A3.12 3.12 0 0 0 6.65 17a5.85 5.85 0 0 1-.53-2.46V9.1z';
const NOSTR_PATH = 'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.611 16.708c-1.182.295-2.2-.05-3.058-.72-.14-.11-.271-.232-.406-.348-.018.018-.036.032-.053.05l-.002.001c-.698.736-1.544.982-2.525.827-1.168-.184-1.937-.895-2.338-2.001a4.078 4.078 0 0 1-.165-.629c-.018-.117-.005-.181.147-.195.703-.063 1.405-.142 2.108-.21.077-.007.121.019.138.098.122.558.368 1.044.912 1.313.353.174.706.148 1.009-.103.343-.284.37-.664.115-1.013-.174-.239-.412-.41-.665-.562-.608-.367-1.248-.678-1.848-1.055-1.031-.648-1.536-1.568-1.386-2.808.167-1.378 1.063-2.21 2.323-2.598.16-.05.324-.085.49-.108.028-.004.073.004.082-.044h3.1c.005.039.046.037.073.043 1.168.233 1.882.934 2.258 2.043.054.157.09.32.123.482.016.08-.008.12-.097.128-.698.058-1.395.127-2.093.192-.079.007-.116-.025-.134-.103-.11-.472-.326-.887-.797-1.108-.337-.159-.673-.138-.967.08-.37.275-.406.668-.132 1.033.174.232.406.4.654.547.612.363 1.256.673 1.858 1.049 1.116.696 1.58 1.713 1.367 3.01-.21 1.273-1.025 2.082-2.238 2.484z';
const FEISHU_PATH = 'M2.727 1.554c2.488 1.272 5.464 1.272 5.464 1.272L3.46 9.888s-2.79-4.124-.733-8.334zM12.6 22.072c-2.773.408-5.518-1.02-5.518-1.02l8.156-5.08s.69 4.84-2.638 6.1zM21.36 3.744c-.814 2.692-3.388 4.66-3.388 4.66L12.34 1.076s4.896-1.02 9.02 2.668zM7.728 14.34c-.924-2.64.444-5.448.444-5.448l6.264 7.044s-4.536 1.764-6.708-1.596z';

export const KANALY: { name: string; path: string }[] = [
  { name: 'WhatsApp', path: siWhatsapp.path },
  { name: 'Telegram', path: siTelegram.path },
  { name: 'Slack', path: SLACK_PATH },
  { name: 'Discord', path: siDiscord.path },
  { name: 'Google Chat', path: siGooglemessages.path },
  { name: 'Signal', path: siSignal.path },
  { name: 'iMessage', path: siImessage.path },
  { name: 'MS Teams', path: MS_TEAMS_PATH },
  { name: 'Matrix', path: siMatrix.path },
  { name: 'LINE', path: siLine.path },
  { name: 'Mattermost', path: siMattermost.path },
  { name: 'Nextcloud', path: siNextcloud.path },
  { name: 'Nostr', path: NOSTR_PATH },
  { name: 'Twitch', path: siTwitch.path },
  { name: 'Zalo', path: siZalo.path },
  { name: 'WeChat', path: siWechat.path },
  { name: 'Feishu', path: FEISHU_PATH },
];

export const OPENCLAW_LICZBY = [
  { wartosc: '380k+', opis: 'Gwiazdek na GitHubie' },
  { wartosc: '80k+', opis: 'Forków na GitHubie' },
  { wartosc: '60 dni', opis: 'Od zera do #1 na GitHubie' },
];

export const AWATARY: Record<string, string> = {
  'Jensen Huang': '/images/jensen-huang.jpg',
  'Sam Altman': '/images/sam-altman.jpg',
  'Peter Steinberger': '/images/peter-steinberger.jpg',
};

// Cytaty zweryfikowane ze źródłami (keynote GTC 2026, X/CNBC 02.2026, WEF 2023).
// Pierwszy jest dosłowny i myślnik należy do oryginału.
export const CYTATY = [
  { cytat: 'OpenClaw to system operacyjny dla osobistego AI. To moment, na który branża czekała — początek nowego renesansu oprogramowania.', autor: 'Jensen Huang', rola: 'CEO NVIDIA · keynote GTC 2026' },
  { cytat: 'Peter Steinberger to geniusz z mnóstwem niesamowitych pomysłów na przyszłość inteligentnych agentów, którzy współpracują ze sobą, robiąc pożyteczne rzeczy dla ludzi.', autor: 'Sam Altman', rola: 'CEO OpenAI' },
  { cytat: 'OpenClaw przybliża ludzi do AI i pomaga budować świat, w którym każdy ma własnych agentów.', autor: 'Peter Steinberger', rola: 'Twórca OpenClaw' },
  { cytat: 'OpenClaw otworzył nową granicę AI dla wszystkich i stał się najszybciej rosnącym projektem open source w historii.', autor: 'Jensen Huang', rola: 'CEO NVIDIA' },
  { cytat: 'Przyszłość będzie ekstremalnie multi-agentowa. OpenClaw będzie dalej żyć jako projekt open source, który OpenAI będzie wspierać.', autor: 'Sam Altman', rola: 'CEO OpenAI' },
  { cytat: 'AI nie odbierze ci pracy. Zrobi to ktoś, kto korzysta z AI.', autor: 'Richard Baldwin', rola: 'Ekonomista · World Economic Forum' },
  { cytat: 'Chcę stworzyć agenta AI, którego nawet moja mama potrafi używać.', autor: 'Peter Steinberger', rola: 'Twórca OpenClaw' },
];

export const SILNIK_CECHY = [
  'Agenci głosowi i tekstowi 24/7',
  'Integracja z 23+ kanałami komunikacji',
  'Modele: ChatGPT, Claude, Gemini + głos (ElevenLabs)',
  'Własne bazy wiedzy dla Twojej branży',
  'Przekazanie rozmowy człowiekowi, gdy agent nie ma pewności',
  'Self-hosted i dane w Polsce (RODO)',
];

export const TERMINAL_START = [
  'Inicjalizacja agenta...',
  'Łączenie z GPT-4o + Claude...',
  'Głos: ElevenLabs (PL, naturalny)...',
  'Integracja: telefon, Slack, Teams, CRM...',
  'Agent aktywny, tryb 24/7',
];

export const TERMINAL_ROZMOWA = [
  { kto: 'pasażer', tekst: '„O której jest autobus z Gryfic do Pobierowa?”', przygaszony: false },
  { kto: 'agent', tekst: 'wyszukuje w rozkładzie (6 przystanków, 276 odjazdów)', przygaszony: true },
  { kto: 'agent', tekst: 'podaje godziny i dni kursowania', przygaszony: false },
  { kto: 'agent', tekst: 'cytuje źródło rozkładu, bez zgadywania', przygaszony: false },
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
  { pytanie: 'Czy budujecie agentów głosowych (voice AI)?', odpowiedz: 'Tak. Telefoniczny asystent AI odbiera połączenia całą dobę i rozmawia po polsku naturalnym głosem. Umawia terminy, sprawdza dane w Waszych systemach, odpowiada na pytania i spisuje zgłoszenia. Korzystamy z ElevenLabs i podpinamy agenta pod Waszą infolinię oraz bazę wiedzy. Jak to brzmi, można posłuchać w naszym publicznym demo rozkładu jazdy.' },
  { pytanie: 'Czego agent głosowy nie zrobi?', odpowiedz: 'Nie poprowadzi negocjacji i nie odstąpi od procedury, bo nie ma od tego mandatu. Nie podejmie decyzji, za którą ktoś musi wziąć odpowiedzialność: reklamacji powyżej ustalonego progu, zmiany umowy, niczego z pieniędzmi. Gorzej radzi sobie z gwarą, mocnym akcentem i rozmową w hałasie. Z klientem, który jest naprawdę wściekły, też nie ma co eksperymentować. Takie rozmowy agent ma rozpoznać i oddać człowiekowi, i tak go ustawiamy.' },
  { pytanie: 'Kiedy automatyzacja się nie opłaca?', odpowiedz: 'Gdy powtarzalnych spraw jest mało, a każda wygląda inaczej. Gdy proces istnieje wyłącznie w głowie jednej osoby i nikt nie umie opisać go krok po kroku, bo wtedy najpierw trzeba go spisać, a to robota po Waszej stronie. Gdy dane siedzą w programie bez API i w segregatorach, koszt integracji potrafi przebić oszczędność. Mówimy o tym na pierwszej rozmowie, przed wyceną, nie po podpisaniu.' },
  { pytanie: 'Jak długo trwa wdrożenie?', odpowiedz: 'Mały zakres to zwykle od 2 do 4 tygodni. Większe integracje z ERP albo CRM to od 1 do 3 miesięcy. Najwięcej czasu zabiera nie pisanie kodu, tylko zebranie od Was wiedzy: cennika, procedur i prawdziwych pytań, które zadają klienci. Jeśli macie to już spisane, idzie szybciej.' },
  { pytanie: 'Co trzeba przygotować przed startem?', odpowiedz: 'Cztery rzeczy. Osobę po Waszej stronie, która zna proces i ma czas odpowiadać na pytania. Materiały, z których agent ma korzystać: cennik, procedury, FAQ, regulamin. Dostępy albo API do systemów, z którymi ma się integrować. I decyzję, co agent może załatwić sam, a co ma od razu przekazać człowiekowi. Ten ostatni punkt najczęściej się odkłada, i to na nim wdrożenia się rozjeżdżają.' },
  { pytanie: 'Czy moje dane są bezpieczne?', odpowiedz: 'Dane trzymamy na serwerach w Polsce albo w chmurze EU, zgodnie z RODO, a każdy klient ma osobną, izolowaną instancję. Podpisujemy umowę powierzenia. Stosujemy standardy bezpieczeństwa zgodne z normą ISO 27001, ale samego certyfikatu ISO nie posiadamy i nie udajemy, że jest inaczej. Treści rozmów nie idą na trenowanie cudzych modeli, a klucze API możecie przynieść własne.' },
  { pytanie: 'Co, jeśli agent czegoś nie wie albo się pomyli?', odpowiedz: 'Agent odpowiada z Waszej bazy wiedzy i podaje źródło. Kiedy nie znajdzie odpowiedzi, ma powiedzieć, że nie wie, i przekazać sprawę dalej, zamiast zgadywać. Tak działa nasze demo rozkładu jazdy: albo podaje godzinę z rozkładu, albo mówi, że jej nie ma. Pomyłki i tak się zdarzają, dlatego przez pierwsze tygodnie czytamy transkrypty rozmów i poprawiamy odpowiedzi. To siedzi w abonamencie, nie na osobnej fakturze.' },
  { pytanie: 'Czy klient pozna, że rozmawia z AI?', odpowiedz: 'Zwykle tak i nie ukrywamy tego. Agent przedstawia się jako asystent, bo udawanie człowieka kończy się źle: rozmówca orientuje się po drugim pytaniu i traci zaufanie nie do agenta, tylko do całej firmy. Głos ma brzmieć naturalnie po to, żeby dobrze się słuchało, nie po to, żeby kogoś nabrać.' },
  { pytanie: 'Jakie firmy obsługujecie?', odpowiedz: 'Od jednoosobowych działalności po średnie firmy. Najlepiej wychodzi to tam, gdzie jest dużo powtarzalnych rozmów albo dokumentów: przychodnie, transport, gastronomia, salony usługowe, sklepy internetowe, kadry i rekrutacja. Jeśli Wasz proces wymaga zgód albo certyfikacji, których nie mamy, powiemy o tym na pierwszej rozmowie zamiast obiecywać.' },
  { pytanie: 'Czy oferujecie wsparcie po wdrożeniu?', odpowiedz: 'Tak, w abonamencie. Starter kosztuje 249 zł netto miesięcznie, Standard 499 zł, Premium 799 zł. Każdy plan obejmuje monitoring jakości odpowiedzi, poprawki i aktualizacje bazy wiedzy, a różnice dotyczą czasu reakcji i tego, jak często rozwijamy scenariusze. Premium ma sens głównie wtedy, gdy agent odbiera telefony w nocy i w weekendy. Bez utrzymania agent po kilku miesiącach zaczyna mijać się z Waszą ofertą, więc nie sprzedajemy wdrożenia bez opieki.' },
  { pytanie: 'Czy mogę zintegrować AI z moim obecnym systemem?', odpowiedz: 'Jeśli system ma API albo eksport danych, prawie zawsze tak: SAP, Oracle, Salesforce, Microsoft 365, Slack, Teams, popularne CRM-y. Gorzej z programami, które nie wypuszczają danych na zewnątrz, i ze starymi systemami lokalnymi bez dokumentacji. Zostaje wtedy integracja przez pliki albo praca na kopii danych. Zawsze mówimy o tym przed wyceną, bo to zmienia koszt i termin.' },
  { pytanie: 'Czy jesteście oficjalnym partnerem OpenClaw?', odpowiedz: 'Nie. Budujemy na OpenClaw, ale nie jesteśmy jego oficjalnym partnerem i nie mamy z tym projektem żadnej umowy. Wybraliśmy go dlatego, że jest otwarty: kod i konfiguracja zostają po stronie klienta, a agenta da się przenieść na własny serwer.' },
  { pytanie: 'Czym różni się wdrożenie z Wami od ClawLabs?', odpowiedz: 'ClawLabs to nasz osobny produkt w modelu self-serve, 399 zł miesięcznie. Zakładacie agenta sami, konfigurujecie go i utrzymujecie po swojej stronie. Wdrożenie agencyjne zaczyna się od 5 000 zł netto i wtedy to my rozbieramy proces, budujemy, testujemy i pilnujemy jakości. Jeśli ktoś ma w firmie osobę techniczną i prosty przypadek, zwykle mówimy wprost: zacznijcie od ClawLabs, do nas wrócicie, gdy zrobi się skomplikowanie.' },
];
