import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'AI Act a chatboty: co obowiązuje od 2 sierpnia 2026',
  description:
    'Kiedy poinformować rozmówcę, że rozmawia z AI? Sprawdź przykładowe powitanie na czacie i infolinii oraz wyjątek z art. 50 AI Act.',
  alternates: { canonical: '/blog/ai-act-chatboty-obowiazki' },
  openGraph: {
    url: '/blog/ai-act-chatboty-obowiazki',
    title: 'AI Act a chatboty: co obowiązuje od 2 sierpnia 2026',
    description:
      'Jak zastosować art. 50 AI Act w powitaniu chatbota i voicebota? Przykłady komunikatów i wytyczne Komisji Europejskiej.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/ai-act-chatboty-obowiazki',
  title: 'AI Act a chatboty: co obowiązuje od 2 sierpnia 2026',
  description:
    'Kiedy poinformować rozmówcę, że rozmawia z AI? Sprawdź przykładowe powitanie na czacie i infolinii oraz wyjątek z art. 50 AI Act.',
  datePublished: '2026-07-26',
  dateModified: '2026-12-24',
  sections: [
    {
      paragraphs: [
        'Od 2 sierpnia 2026 r. stosuje się art. 50 AI Act. Zgodnie z ust. 1 dostawca systemu AI przeznaczonego do bezpośredniej interakcji z ludźmi ma go tak zaprojektować, aby rozmówca wiedział o kontakcie z AI. Przepis przewiduje wyjątek, gdy jest to oczywiste w danych okolicznościach.',
        'Na infolinii można zacząć słowami „Dzień dobry, jestem głosowym asystentem AI. Czy chcesz sprawdzić termin wizyty?”. Na czacie sprawdzi się widoczny nad polem wpisywania komunikat „Tu Ada, asystentka AI. Pomogę oszacować koszt wdrożenia”. Oba przykłady pokazują, jak od razu wyjaśnić rolę systemu.',
        'Opisujemy praktykę projektowania rozmów. Ocenę obowiązków prawnych w konkretnym wdrożeniu warto omówić z prawnikiem.',
      ],
    },
    {
      heading: 'Co dokładnie nakazuje artykuł 50',
      link: { label: 'Zobacz wyjaśnienia Komisji Europejskiej dotyczące art. 50 AI Act', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' },
      paragraphs: [
        'Przepis dotyczy systemów AI przeznaczonych do bezpośredniej interakcji z człowiekiem. Chatbot na stronie sklepu, agent głosowy odbierający infolinię, asystent w komunikatorze. Wszystkie mieszczą się w tej definicji.',
        'Informacja ma dotrzeć do człowieka najpóźniej przy pierwszej interakcji. Zgodnie z ust. 5 ma być jasna i odróżnialna oraz spełniać stosowne wymogi dostępności. Sprawdźcie na telefonie, czy komunikat jest widoczny bez otwierania regulaminu i czy czytnik ekranu odczytuje go przed rozpoczęciem rozmowy.',
        'Przy ocenie, czy kontakt z AI jest oczywisty, liczy się perspektywa rozsądnie poinformowanej, uważnej i ostrożnej osoby oraz kontekst rozmowy. Na infolinii z naturalnie brzmiącym głosem wybieramy bezpośrednie powitanie z informacją o AI.',
        'Ten sam artykuł obejmuje też inne rzeczy: oznaczanie treści generowanych przez AI, deepfake i systemy rozpoznawania emocji. Dla typowej firmy usługowej najistotniejszy jest jednak wątek chatbotowy, bo dotyczy narzędzia, które być może już macie uruchomione.',
      ],
    },
    {
      heading: 'Co to znaczy przy wdrożeniu, punkt po punkcie',
      paragraphs: [
        'Sprowadza się to do kilku konkretnych decyzji konfiguracyjnych. Żadna z nich nie jest trudna technicznie. Trudność polega na tym, żeby o nich pamiętać we wszystkich kanałach, a łatwo poprawić sam czat na stronie i uznać temat za zamknięty.',
      ],
      bullets: [
        'W pierwszym zdaniu rozmowy głosowej warto powiedzieć wprost, że rozmówca rozmawia z AI. W czacie taką informację można umieścić obok pola wiadomości.',
        'Sprawdźcie, co widzi osoba, która rozpoczyna rozmowę w Messengerze lub na WhatsAppie. Mogła tam trafić bez wizyty na stronie.',
        'Prośba o człowieka działa zawsze i agent o tej możliwości mówi. To akurat nie wynika wprost z artykułu 50, ale jest tanim sposobem, żeby rozmowa nie kończyła się poczuciem zamknięcia w pętli.',
        'Nazwa agenta nie sugeruje, że to pracownik. Imię jest w porządku, o ile obok pada informacja o automacie. Podpisywanie się stanowiskiem w rodzaju „konsultant" bez takiego zastrzeżenia jest proszeniem się o kłopot.',
        'Przy aktualizacji istniejącego bota sprawdźcie też starsze punkty wejścia, np. bezpośredni link do czatu oraz telefon przekierowany z centrali.',
      ],
    },
    {
      heading: 'Co już obowiązuje, a co przesunięto',
      link: { label: 'Harmonogram stosowania przepisów według Komisji Europejskiej', href: 'https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act' },
      paragraphs: [
        'Wdrożenie chatbota i ocena systemu wspierającego rekrutację to dwa różne pytania. Te daty pomagają ustalić, który przepis sprawdzić w pierwszej kolejności.',
      ],
      bullets: [
        'Od 2 lutego 2025 obowiązuje zakaz wybranych zastosowań AI oraz obowiązek zapewnienia kompetencji w zakresie AI osobom, które takich systemów używają w firmie.',
        'Od 2 sierpnia 2025 obowiązują przepisy dotyczące modeli ogólnego przeznaczenia, czyli tej warstwy, którą dostarczają dostawcy modeli językowych.',
        'Od 2 sierpnia 2026 r. stosuje się obowiązek informowania rozmówcy o bezpośrednim kontakcie z AI, o którym mowa w art. 50 ust. 1.',
        'Do 2 grudnia 2027 przesunięto szczegółowe wymagania dla systemów wysokiego ryzyka z załącznika III, gdzie mieści się między innymi rekrutacja i edukacja.',
        'Do 2 sierpnia 2028 przesunięto wymagania dla AI wbudowanej w produkty objęte odrębnymi regulacjami.',
      ],
    },
    {
      heading: 'Rekrutacja to osobna historia',
      paragraphs: [
        'Kluczowe jest zadanie systemu. Chatbot udzielający informacji o godzinach pracy biura i narzędzie oceniające kandydatów wymagają odrębnej analizy. Załącznik III wymienia m.in. systemy służące do analizy lub filtrowania zgłoszeń i oceny kandydatów.',
        'Dla systemów wysokiego ryzyka rozporządzenie przewiduje znacznie więcej niż zdanie w powitaniu: dokumentację, zarządzanie ryzykiem, nadzór człowieka, rejestrowanie zdarzeń. Te wymagania zostały przesunięte na grudzień 2027, więc jest czas na przygotowanie. Nie znaczy to jednak, że temat można odłożyć i zapomnieć.',
        'Dlatego przy wdrożeniach rekrutacyjnych trzymamy się jednej zasady od początku, niezależnie od dat w rozporządzeniu. Agent porządkuje zgłoszenia i przygotowuje rekomendacje, natomiast nikogo nie odrzuca samodzielnie. Decyzja o kandydacie zostaje po stronie rekrutera i ma być możliwa do prześledzenia. Tak jest uczciwiej wobec kandydatów i wygodniej, gdy trzeba będzie pokazać, jak system działa.',
      ],
    },
    {
      heading: 'Jak to wygląda u nas',
      paragraphs: [
        'Nasi agenci przedstawiają się jako asystent automatyczny od początku, jeszcze zanim przepis zaczął obowiązywać. Nie z przezorności regulacyjnej. Z prostszego powodu: rozmowa idzie lepiej, kiedy dzwoniący wie, z czym ma do czynienia, i nie traci czasu na sprawdzanie, czy po drugiej stronie jest człowiek.',
        'Można to usłyszeć bez umawiania się z nami. Pod adresem asystenci-glosowi.vercel.app udostępniamy demo pięciu asystentów branżowych, a pod pks-gryfice-demo.vercel.app agenta odpowiadającego na pytania o rozkłady jazdy. To drugie zbudowaliśmy na publicznie dostępnych danych rozkładowych regionalnego przewoźnika; przewoźnik nie jest naszym klientem, to nasza własna prezentacja techniczna.',
        'Jeżeli macie już uruchomionego agenta, niekoniecznie od nas, i chcecie sprawdzić samo powitanie pod kątem sierpniowego terminu, odezwijcie się. Przesłuchanie kilku nagrań i przejrzenie konfiguracji kanałów zajmuje krótko i nie robimy z tego osobnej usługi.',
      ],
    },
    {
      heading: 'Czego ten tekst nie załatwia',
      paragraphs: [
        'Nie zastępuje opinii prawnej i nie jest listą kontrolną zgodności. AI Act ma kilkaset stron, a to, które przepisy dotyczą akurat Waszego systemu, zależy od jego roli i od tego, czy występujecie jako dostawca, czy jako podmiot stosujący. Ta różnica bywa istotna, a rozstrzyga ją prawnik, nie firma wdrożeniowa.',
        'Nie podajemy tu też konkretnych kwot kar. Rozporządzenie ustala je jako procent światowego obrotu z górnymi widełkami zależnymi od rodzaju naruszenia, a przekładanie tego na złotówki dla konkretnej firmy jest robotą dla kancelarii. Wolimy tego nie zgadywać.',
        'Na koniec wykonajcie prosty test. Poproście kogoś spoza zespołu o rozpoczęcie rozmowy. Po pierwszej odpowiedzi zapytajcie, z kim rozmawia i skąd to wie. Jeśli trzeba otworzyć regulamin, poprawcie powitanie.',
      ],
    },
  ],
  howTo: {
    title: 'Jak sprawdzić własnego agenta przed 2 sierpnia',
    steps: [
      {
        name: 'Wypisz wszystkie kanały, w których agent odpowiada',
        text: 'Czat na stronie, Messenger, WhatsApp, infolinia, formularz z automatyczną odpowiedzią. Każdy z nich to osobne pierwsze zetknięcie z systemem, więc każdy trzeba sprawdzić oddzielnie.',
      },
      {
        name: 'Przeczytaj i przesłuchaj powitanie w każdym z nich',
        text: 'Sprawdź, czy komunikat mówi wprost o AI. Czy osoba rozpoczynająca rozmowę na telefonie może go odczytać przed wpisaniem pierwszej wiadomości?',
      },
      {
        name: 'Sprawdź, czy nazwa agenta nikogo nie wprowadza w błąd',
        text: 'Imię jest w porządku. Podpis sugerujący, że to pracownik działu obsługi, bez zaznaczenia, że rozmowa jest automatyczna, już nie.',
      },
      {
        name: 'Upewnij się, że prośba o człowieka działa',
        text: 'Zadzwoń albo napisz i poproś o połączenie z pracownikiem. Sprawdź, czy agent to rozpoznaje i czy przekazuje sprawę razem z tym, co już ustalił.',
      },
      {
        name: 'Skonsultuj wątpliwe przypadki z prawnikiem',
        text: 'Jeśli agent bierze udział w rekrutacji, ocenie zdolności kredytowej albo w innym obszarze z załącznika III, obowiązki są znacznie szersze niż samo powitanie. To moment na rozmowę z kancelarią.',
      },
    ],
  },
  faq: [
    {
      question: 'Czy obowiązek informowania o chatbocie został przesunięty?',
      answer:
        'Do informowania o bezpośrednim kontakcie z AI stosuje się art. 50 ust. 1 od 2 sierpnia 2026 r. Późniejsze terminy dla systemów wysokiego ryzyka dotyczą innych obowiązków.',
    },
    {
      question: 'Wystarczy zapis w regulaminie serwisu?',
      answer:
        'Sens przepisu jest inny. Informacja ma dotrzeć do osoby najpóźniej przy pierwszym kontakcie i ma być zrozumiała, a regulaminu nikt nie czyta przed napisaniem pierwszej wiadomości na czacie. Bezpieczniej umieścić ją w powitaniu agenta, w każdym kanale osobno.',
    },
    {
      question: 'Czy agent może mieć imię?',
      answer:
        'Może. Na przykład podpis „Ada, asystentka AI” łączy imię z informacją, z kim rozmawia klient. Samo imię tego nie wyjaśnia.',
    },
    {
      question: 'Czy to dotyczy chatbota, który działa u nas od dawna?',
      answer:
        'W wyjaśnieniach Komisji Europejskiej obowiązek z art. 50 ust. 1 obejmuje również wcześniej uruchomione systemy spełniające jego warunki. Sprawdźcie, co słyszy lub widzi użytkownik przy pierwszym kontakcie.',
    },
    {
      question: 'Czy voicebot musi to mówić przy każdej rozmowie?',
      answer:
        'Przepis wskazuje pierwszą interakcję i przewiduje wyjątek, gdy kontakt z AI jest oczywisty. Na infolinii proponujemy krótkie powitanie przy każdym połączeniu, np. „Dzień dobry, tu asystent AI przychodni”. Dzięki temu usłyszy je też osoba, która dzwoni pierwszy raz.',
    },
    {
      question: 'Co z agentem, który obsługuje rekrutację?',
      answer:
        'Sprawdźcie, czy narzędzie tylko umawia rozmowy, czy ocenia kandydatów. W drugim przypadku trzeba przeanalizować klasyfikację systemu, w tym art. 6 i załącznik III. Warto omówić z prawnikiem cel systemu, zakres jego decyzji i rolę człowieka.',
    },
    {
      question: 'Czy pomagacie doprowadzić agenta do zgodności?',
      answer:
        'Konfigurację agenta ustawiamy tak, żeby przedstawiał się od pierwszego zdania, i robimy to standardowo, także w istniejących wdrożeniach. Nie wydajemy natomiast opinii prawnych ani zaświadczeń o zgodności z AI Act, bo to nie jest rola firmy technologicznej.',
    },
  ],
  related: [
    { label: 'RODO a chatbot i voicebot: gdzie trafiają dane z rozmów', href: '/blog/rodo-a-chatbot-i-voicebot' },
    { label: 'Słownik AI: AI Act, RODO, halucynacja i reszta pojęć', href: '/slownik' },
    { label: 'Chatbot AI dla firm', href: '/uslugi/chatbot-ai' },
    { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
    { label: 'AI w rekrutacji', href: '/branze/ai-w-rekrutacji' },
    { label: 'AI dla kancelarii prawnej', href: '/branze/ai-dla-kancelarii' },
    { label: 'Ile kosztuje wdrożenie AI', href: '/cennik' },
  ],
  sources: [
    { label: 'AI Act, rozporządzenie (UE) 2024/1689', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/pol' },
    { label: 'Komisja Europejska, pytania i odpowiedzi o art. 50 AI Act', href: 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act' },
    { label: 'Komisja Europejska, harmonogram stosowania AI Act', href: 'https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act' },
  ],
  ctaHeading: 'Sprawdzimy powitanie Waszego agenta',
  ctaSub:
    'Jeśli macie już chatbota albo voicebota i chcecie przejrzeć konfigurację przed sierpniowym terminem, odezwijcie się. Pierwsza rozmowa jest bezpłatna, a przy okazji powiemy, co jeszcze da się poprawić w samych rozmowach.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
