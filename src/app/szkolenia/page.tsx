import type { Metadata } from 'next';
import SeoLanding, { SeoLandingContent } from '@/components/SeoLanding';

export const metadata: Metadata = {
  title: 'Szkolenia AI dla firm: Claude i Codex w praktyce',
  description:
    'Szkolenie AI dla firm na Waszych zadaniach: Claude i Codex dla księgowości, HR, handlowców i zarządu. Zobacz program, przebieg i jak wycenić zajęcia.',
  alternates: { canonical: '/szkolenia' },
  openGraph: {
    url: '/szkolenia',
    title: 'Szkolenia AI dla firm: Claude i Codex na Waszych zadaniach',
    description: 'Co ćwiczą poszczególne działy, jak wygląda szkolenie i kiedy wystarczy darmowy kurs.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: SeoLandingContent = {
  path: '/szkolenia',
  updated: '2026-12-29',
  breadcrumbLabel: 'Szkolenia AI',
  h1: 'Szkolenia AI dla firm',
  lead: 'Uczymy zespoły pracy z Claude i Codexem na ich własnych zadaniach. Przed zajęciami zbieramy przykłady z Waszej pracy, a uczestnicy przerabiają je sami, krok po kroku. Nie trzeba umieć programować. Termin, długość i cenę ustalamy po krótkiej rozmowie o tym, kto przyjdzie i czego potrzebuje.',
  serviceName: 'Szkolenia AI dla firm: Claude i Codex',
  serviceDescription:
    'Szkolenia dla zespołów z pracy z Claude i Codexem, prowadzone na zadaniach uczestników: dokumenty, arkusze, korespondencja, powtarzalna praca biurowa i bezpieczne używanie danych firmy.',
  sections: [
    {
      heading: 'Co ćwiczy każdy dział',
      paragraphs: [
        'Ogólne szkolenie „o AI” wszyscy miło wspominają i nikt z niego nie korzysta. Dlatego zadania wybieramy osobno dla każdej grupy. Przykłady:',
      ],
      table: {
        opis: 'Przykładowe zadania na szkoleniu',
        kolumny: ['Grupa', 'Zadanie na zajęciach', 'Czego pilnujemy'],
        wiersze: [
          ['Księgowość', 'uzgodnienie dwóch zestawień, opis różnic, pismo do kontrahenta', 'kwoty liczy arkusz, a nie czat'],
          ['HR i kadry', 'ogłoszenie o pracę, plan wdrożenia nowej osoby, odpowiedź na pytanie pracownika', 'żadnych CV i danych pracowników bez zgody firmy'],
          ['Handlowcy', 'przygotowanie do spotkania, oferta z notatek, wiadomość po rozmowie', 'ceny i obietnice sprawdza człowiek'],
          ['Prawnicy i kancelarie', 'streszczenie umowy, porównanie dwóch wersji, lista pytań do klienta', 'każdy cytowany przepis trzeba otworzyć w źródle'],
          ['Zarząd i kierownicy', 'raport z kilku plików, scenariusze decyzji, wybór pracy do automatyzacji', 'co wolno wkleić i kto za to odpowiada'],
          ['Osoby techniczne', 'małe narzędzie lub skrypt w Claude Code albo Codexie', 'kopia plików i przegląd zmian przed użyciem'],
        ],
      },
    },
    {
      heading: 'Co zostaje po szkoleniu',
      paragraphs: [
        'Uczestnik wychodzi z gotowymi poleceniami do zadań, które robi co tydzień. Sam je napisał i poprawił, więc wie, dlaczego działają. Firma dostaje krótką listę zasad: jakich danych nie wklejamy, co zawsze sprawdza człowiek i których kont używamy.',
        'Nie obiecamy, że każdy zaoszczędzi określoną liczbę godzin. To zależy od pracy. Możemy za to zmierzyć jedno zadanie przed zajęciami i to samo zadanie po nich.',
      ],
    },
    {
      heading: 'Dlaczego Claude i Codex',
      paragraphs: [
        'Bo sami na nich pracujemy, przy naszych produktach i zleceniach. Budujemy między innymi Zleć Mi To, gdzie agentka Ada przyjmuje zlecenia w rozmowie, i Superkadrową, kadrową AI. Claude dobrze radzi sobie z długimi dokumentami i pisaniem po polsku. Codex i Claude Code pracują na plikach i budują małe narzędzia. Jeśli firma płaci już za ChatGPT, większość ćwiczeń da się zrobić także tam.',
        'Narzędzia zmieniają się co kilka tygodni, więc uczymy przede wszystkim sposobu pracy: jak opisać zadanie, dać przykład i sprawdzić wynik. Położenie przycisku i tak się zmieni.',
      ],
      link: { label: 'Claude, ChatGPT czy Codex: porównanie z cenami', href: '/akademia/claude-chatgpt-czy-codex' },
    },
    {
      heading: 'Kiedy wystarczy darmowy kurs',
      paragraphs: [
        'Jeśli jedna osoba chce spróbować, niech zacznie od naszej Akademii. Jest bezpłatna i bez zapisu, a pierwsza ścieżka prowadzi od wyboru narzędzia do prostego agenta.',
        'Szkolenie ma sens, gdy kilka osób robi podobną pracę i ma ją robić tak samo. Albo gdy część zespołu już używa AI po cichu, a nikt nie ustalił, co wolno.',
      ],
      link: { label: 'Przejdź do bezpłatnej Akademii AI', href: '/akademia' },
    },
  ],
  howTo: {
    title: 'Jak wygląda współpraca',
    steps: [
      { name: 'Krótka rozmowa', text: 'Pytamy, kto weźmie udział, co robi na co dzień i czego już próbował.' },
      { name: 'Wasze zadania', text: 'Przysyłacie kilka typowych zadań bez danych osobowych i tajemnic firmy. Z nich robimy ćwiczenia.' },
      { name: 'Oferta', text: 'Dostajecie program, długość zajęć i cenę. Dopiero wtedy decydujecie.' },
      { name: 'Zajęcia', text: 'Mało slajdów. Każdy pracuje na swoim komputerze i swoim zadaniu.' },
      { name: 'Sprawdzenie', text: 'Wracamy do ćwiczonych zadań i sprawdzamy, co weszło w nawyk, a co trzeba poprawić.' },
    ],
  },
  pricing: {
    title: 'Od czego zależy cena',
    note: 'Nie podajemy jednej kwoty, bo zajęcia dla czterech księgowych i dla dwudziestu handlowców to inna praca.',
    rows: [
      { name: 'Szkolenie dla zespołu', price: 'wycena po rozmowie', description: 'Zależy od liczby osób, długości i tego, ile ćwiczeń przygotowujemy na Waszych materiałach.' },
      { name: 'Akademia AI', price: '0 zł', description: 'Kurs na stronie, do przejścia we własnym tempie. Bez rejestracji.' },
    ],
  },
  faq: [
    {
      question: 'Czy trzeba znać się na programowaniu?',
      answer:
        'Nie. Księgowość, HR, handlowcy i zarząd pracują na dokumentach, arkuszach i wiadomościach. Część z Claude Code i Codexem jest dla chętnych i też zaczyna się od prostego zadania.',
    },
    {
      question: 'Jakie konta są potrzebne na szkolenie AI?',
      answer:
        'Ustalamy to przed zajęciami. Część ćwiczeń da się zrobić na darmowym planie Claude lub ChatGPT, ale Claude Code wymaga płatnego. Do pracy z danymi firmy radzimy konto firmowe, a nie prywatne pracowników.',
    },
    {
      question: 'Czy możemy ćwiczyć na prawdziwych dokumentach?',
      answer:
        'Na ich układzie tak, na danych osobowych nie. Nazwiska, numery i kwoty zamieniamy wcześniej na zmyślone. Pokazujemy też, jak robić to samemu, bo to przyda się po szkoleniu bardziej niż niejedna sztuczka.',
    },
    {
      question: 'Czy szkolenie można dofinansować?',
      answer:
        'Nie obiecujemy tego. Warunki KFS i innych programów ustala instytucja, która daje pieniądze, i wymagania dotyczą także firmy szkoleniowej. Jeśli na nie liczycie, napiszcie o tym przed ustaleniem terminu.',
    },
    {
      question: 'Czym różni się szkolenie od wdrożenia agenta AI?',
      answer:
        'Na szkoleniu ludzie uczą się robić swoją pracę szybciej, z pomocą czatu. Agent wykonuje konkretne zadanie sam, na przykład odbiera telefon. Często dopiero szkolenie pokazuje, które zadanie warto oddać agentowi.',
    },
  ],
  cta: {
    heading: 'Powiedz, co zabiera Wam najwięcej czasu',
    sub: 'Wystarczą trzy rzeczy: ile osób, z jakiego działu i jedno zadanie, które powtarzacie co tydzień.',
  },
  related: [
    { label: 'Akademia AI: darmowy kurs', href: '/akademia' },
    { label: 'Jak pisać polecenia do AI', href: '/akademia/jak-pisac-polecenia-do-ai' },
    { label: 'Dane firmy w czacie AI', href: '/akademia/dane-firmy-w-czacie-ai' },
    { label: 'Jak wdrożyć AI w firmie', href: '/blog/jak-wdrozyc-ai-w-firmie' },
  ],
};

export default function Page() {
  return <SeoLanding content={content} />;
}
