import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'KSeF a AI: jak zautomatyzować obieg faktur po 2026',
  description:
    'KSeF uporządkował format faktur, ale nie cały obieg kosztów. Gdzie agent AI pomaga przy dekretacji i płatnościach, a gdzie XML wystarcza bez żadnej AI.',
  alternates: { canonical: '/blog/ksef-a-automatyzacja-faktur-ai' },
  openGraph: {
    url: '/blog/ksef-a-automatyzacja-faktur-ai',
    title: 'KSeF a AI: jak zautomatyzować obieg faktur po 2026',
    description:
      'Faktury kosztowe przychodzą z KSeF jako XML. Co da się z tym zrobić zwykłym programem, gdzie przydaje się agent AI i co się zmienia 1 stycznia 2027.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/ksef-a-automatyzacja-faktur-ai',
  title: 'KSeF a AI: jak zautomatyzować obieg faktur po 2026',
  description:
    'KSeF uporządkował format faktur, ale nie cały obieg kosztów. Gdzie agent AI pomaga przy dekretacji i płatnościach, a gdzie XML wystarcza bez żadnej AI.',
  datePublished: '2026-12-09',
  dateModified: '2026-12-24',
  sections: [
    {
      paragraphs: [
        'Od kwietnia 2026 prawie każda faktura między polskimi firmami powstaje w Krajowym Systemie e-Faktur. Od stycznia 2027 dołączają ostatni, czyli najmniejsi sprzedawcy, którzy do tej pory mogli wystawiać faktury po staremu. Księgowość dostaje więc dokumenty w jednym formacie, z jednego miejsca, z numerem nadanym przez system.',
        'Brzmi jak koniec ręcznego przepisywania faktur. I w dużej części tak jest. Tylko że przepisywanie było najprostszą częścią obiegu kosztów. Zostaje pytanie, na jakie konto i do jakiego projektu zaksięgować wydatek, czy faktura zgadza się z zamówieniem, czy przelew poszedł na właściwy rachunek. KSeF tego za nikogo nie rozstrzyga.',
        'Ten tekst jest o tym, gdzie w obiegu faktur po KSeF ma sens agent AI, a gdzie wystarczy zwykły program, bo dane są już poukładane. Najpierw jednak zastrzeżenie. Jesteśmy firmą technologiczną, nie biurem rachunkowym ani doradcą podatkowym. Terminy poniżej sprawdziliśmy na stronach Ministerstwa Finansów i w aktualnych źródłach branżowych, stan na 24 grudnia 2026. Jak rozliczyć konkretną fakturę, ustalcie z księgową albo doradcą.',
      ],
    },
    {
      heading: 'Jakie terminy KSeF obowiązują, a jakie dopiero przed nami?',
      paragraphs: [
        'Harmonogram był kilka razy przesuwany, więc w internecie krąży sporo wersji. Daty poniżej pochodzą z serwisu Ministerstwa Finansów ksef.podatki.gov.pl. Wyjątek to kary: tu opieramy się na informacji Kancelarii Prezydenta o podpisanej ustawie.',
      ],
      bullets: [
        '1 lutego 2026: obowiązek wystawiania faktur w KSeF objął firmy, których sprzedaż z VAT przekroczyła 200 mln zł w 2024 roku. Od tego samego dnia wszyscy podatnicy odbierają faktury przez KSeF.',
        '1 kwietnia 2026: obowiązek wystawiania objął pozostałe firmy.',
        'Do 31 grudnia 2026: można jeszcze wystawiać faktury poza KSeF, papierowe albo elektroniczne, jeśli miesięczna sprzedaż z VAT udokumentowana takimi fakturami nie przekracza 10 000 zł. Do końca roku można też wystawiać faktury z kasy rejestrującej.',
        '1 stycznia 2027: oba wyjątki wygasają. Paragon z NIP-em do 450 zł przestaje być fakturą uproszczoną. Przy przelewach między czynnymi podatnikami VAT trzeba podawać numer KSeF faktury albo identyfikator płatności zbiorczej, także w podzielonej płatności. Ministerstwo w swoich odpowiedziach na pytania pisze, że odroczenia tego obowiązku nie planuje.',
        'Kary z art. 106ni ustawy o VAT miały działać od 1 stycznia 2027. Ustawa z 6 listopada 2026 przesuwa je na 1 stycznia 2028, prezydent podpisał ją 16 grudnia 2026. Ma wejść w życie 31 grudnia. Publikacji w Dzienniku Ustaw nie udało nam się jeszcze potwierdzić, więc sprawdźcie ją przed końcem roku.',
      ],
    },
    {
      paragraphs: [
        'Jedno trzeba powiedzieć wyraźnie, bo łatwo to pomylić. Nawet jeśli przesunięcie kar wejdzie w życie, przesuwa ono tylko kary administracyjne. Obowiązek korzystania z KSeF zostaje, numer KSeF w przelewach też, a odpowiedzialność karna skarbowa za wadliwe faktury działa niezależnie od tego. Rok bez kar to czas na poukładanie procesu, a nie na odłożenie tematu.',
      ],
    },
    {
      heading: 'Co KSeF faktycznie zmienia w obiegu faktur kosztowych?',
      paragraphs: [
        'Faktura w KSeF to plik XML w ustalonej strukturze, obecnie FA(3). Każde pole ma swoje miejsce: NIP sprzedawcy, data, pozycje, stawki, kwoty, numer rachunku. PDF, który ktoś przyśle mailem, jest już tylko wizualizacją. Fakturą jest to, co przyjął system i czemu nadał numer KSeF.',
        'Po stronie kupującego zmienia się kilka rzeczy naraz. Faktury nie przychodzą na skrzynkę, tylko czekają w systemie i Wasz program musi je sam pobrać. KSeF nie wysyła żadnych powiadomień, więc jeśli nikt albo nic nie sprawdza regularnie nowych dokumentów, faktura może leżeć tam tygodniami. Nie ma też akceptacji po stronie odbiorcy: faktura jest uznana za otrzymaną w momencie nadania numeru. Każdy sprzedawca, który wpisze Wasz NIP, może Wam ją wystawić.',
        'No i numer KSeF zaczyna żyć dalej, poza samą fakturą. Od stycznia trafia do tytułu przelewu, czyli łączy dokument z płatnością w sposób, który do tej pory zależał od tego, jak starannie ktoś przepisał numer faktury.',
      ],
    },
    {
      heading: 'Do czego AI nie jest potrzebne, skoro faktura to XML?',
      paragraphs: [
        'Zaczynamy od tego, bo sporo ofert „AI do faktur” sprzedaje dziś coś, czego KSeF już nie wymaga. Odczytywanie danych z faktury to przy XML-u robota dla parsera, czyli zwykłego programu, który czyta plik według znanego schematu. Robi to bezbłędnie, szybko i za ułamek kosztu modelu językowego.',
      ],
      bullets: [
        'Wyciąganie NIP-u, kwot, stawek VAT i dat z faktury z KSeF. Dane są w polach, nie trzeba ich odgadywać ze skanu.',
        'Sprawdzanie, czy sprzedawca jest czynnym podatnikiem VAT i czy rachunek jest na białej liście. To zapytanie do rejestru, a nie zadanie dla AI.',
        'Parowanie przelewu z fakturą po numerze KSeF, gdy kontrahent go podał. Zgadza się albo się nie zgadza.',
        'Import faktur do systemu księgowego. Większość programów księgowych ma już pobieranie z KSeF i jeśli Wasz ma, nie ma czego tu budować.',
      ],
    },
    {
      paragraphs: [
        'Jeżeli ktoś proponuje Wam model językowy do czytania faktur z KSeF, zapytajcie, po co. Używanie AI tam, gdzie wystarcza reguła, jest droższe i mniej przewidywalne. My też tego nie robimy.',
      ],
    },
    {
      heading: 'Gdzie agent AI faktycznie pomaga po KSeF?',
      paragraphs: [
        'Pomaga tam, gdzie poprawny XML niczego nie rozstrzyga, bo potrzebna jest interpretacja albo kontekst spoza faktury. Takich miejsc w obiegu kosztów jest więcej, niż się wydaje.',
        'Pierwsze to dekretacja i kategoryzacja kosztów. Pozycja „usługa zgodnie z umową z dnia 3.11” jest poprawna formalnie, ale nic nie mówi o tym, czy to marketing, serwis maszyn czy doradztwo, i do którego projektu albo miejsca powstawania kosztów ją przypisać. Agent może zaproponować konto i kategorię na podstawie historii faktur od tego dostawcy, treści pozycji i umów, które macie w systemie. Księgowa zatwierdza albo poprawia, a poprawka trafia do historii, z której agent korzysta przy kolejnej fakturze.',
        'Drugie to dopasowanie faktury do zamówienia i przyjęcia towaru. Numer KSeF łączy fakturę z przelewem, ale nie z zamówieniem. Gdy na zamówieniu jest „100 szt. uchwytów typu B”, a na fakturze nazwa z katalogu dostawcy i inna jednostka, prosta reguła się wyłoży. Agent porównuje treść, ilości i ceny, wskazuje różnice i pyta człowieka tylko wtedy, gdy coś się nie zgadza.',
        'Trzecie to anomalie. Brak akceptacji w KSeF oznacza, że do systemu trafi każda faktura z Waszym NIP-em, także taka, której nikt nie zamawiał. Agent może oznaczyć fakturę od nieznanego wcześniej kontrahenta, kwotę wyraźnie odbiegającą od dotychczasowych rozliczeń z tym dostawcą, zmianę numeru rachunku, podwójnie zafakturowaną usługę albo fakturę, do której nie ma żadnego zamówienia ani umowy. Nie decyduje, czy to oszustwo. Zatrzymuje płatność do wyjaśnienia i mówi, co mu się nie spodobało.',
        'Czwarte to pilnowanie terminów i braków. Agent sprawdza nowe faktury w programie, który pobiera je z KSeF, przypomina o płatnościach i podpowiada, które przelewy w paczce nie mają jeszcze numeru KSeF. Tu akurat sporo da się zrobić regułami, a AI przydaje się dopiero przy wyjątkach, na przykład gdy trzeba z maila dostawcy zrozumieć, której faktury dotyczy korekta.',
      ],
    },
    {
      heading: 'Co z fakturami, które do KSeF nie trafiają?',
      paragraphs: [
        'Tu stary problem skanów i PDF-ów zostaje i tu modele językowe robią dokładnie to, do czego zostały zbudowane: czytają dokument bez ustalonego układu i zamieniają go w dane.',
      ],
      bullets: [
        'Faktury od zagranicznych dostawców. KSeF nie służy do raportowania zakupów z zagranicy, więc faktura za narzędzie w chmurze, hotel w Berlinie czy części z Czech dalej przychodzi jako PDF, często w obcym języku.',
        'Paragony i rachunki z delegacji, parkingi, drobne zakupy pracowników. Od stycznia 2027 paragon z NIP-em przestaje być fakturą, więc część z nich trzeba będzie inaczej udokumentować, a reszta i tak zostaje papierem albo zdjęciem w telefonie.',
        'Faktury od najmniejszych sprzedawców, którzy do końca grudnia 2026 mogą jeszcze wystawiać poza KSeF. Ta grupa znika z początkiem roku, więc to temat na kilka tygodni, a nie na lata.',
        'Dokumenty, które nie są fakturą, a od których zależy księgowanie: umowy, protokoły odbioru, potwierdzenia zamówień.',
      ],
    },
    {
      paragraphs: [
        'Uczciwie trzeba dodać, że w wielu polskich firmach po styczniu 2027 tych dokumentów będzie po prostu mało. Jeśli w miesiącu macie pięć faktur zagranicznych i garść paragonów, osobny agent do ich czytania się nie zwróci. Sens pojawia się przy kilkudziesięciu lub kilkuset takich dokumentach albo wtedy, gdy agent i tak już pracuje przy dekretacji i dokładacie mu kolejne źródło. Do policzenia tego służy nasz kalkulator ROI.',
      ],
    },
    {
      heading: 'Jak to może wyglądać w praktyce?',
      paragraphs: [
        'Przykładowy obieg, który składamy z klientami, wygląda mniej więcej tak. Program księgowy pobiera faktury z KSeF, tak jak robi to dziś. Agent pracuje na tych danych: proponuje dekretację, szuka zamówienia i przyjęcia, porównuje z historią dostawcy. Równolegle zbiera dokumenty spoza KSeF ze skrzynki i od pracowników i zamienia je w ten sam układ danych. Na końcu księgowa albo osoba z działu finansów dostaje listę do zatwierdzenia: większość pozycji z propozycją do kliknięcia, kilka oznaczonych do wyjaśnienia, z opisem dlaczego.',
        'W procesach, które dotykają pieniędzy, agent u nas nie działa sam. Przygotowuje pracę, człowiek ją zatwierdza. Zwykle na początku zatwierdza się wszystko, a po kilku tygodniach, gdy widać, jak agent sobie radzi, część zespołów zostawia sobie tylko wyjątki. Część woli sprawdzać każdą pozycję i tak już zostaje. To też jest w porządku.',
        'Z systemami łączymy się przez API albo gotowe konektory, a gdy program nie daje takiej możliwości, pracujemy na eksportach plików. Dokładny zakres zależy od tego, z czego korzystacie, i ustalamy go na początku. Małe wdrożenie, czyli jeden proces z integracjami, zamykamy zwykle w 2 do 4 tygodni i zaczyna się od 5 000 zł netto. Dane z faktur to także dane kontrahentów, często osób prowadzących jednoosobową działalność, więc przed startem ustalamy, gdzie są przetwarzane i na jakiej podstawie. Więcej o tym piszemy w tekście o RODO.',
      ],
    },
    {
      heading: 'Kiedy automatyzacja faktur z AI się nie opłaca?',
      paragraphs: [
        'Wtedy, gdy faktur jest mało, dostawcy są ciągle ci sami, a księgowa zna ich na pamięć. Firma z trzydziestoma fakturami kosztowymi miesięcznie, z czego dwadzieścia to stałe abonamenty, zyska więcej na porządnie ustawionych regułach w programie księgowym niż na agencie. Tak to oceniamy i mówimy to klientom na pierwszej rozmowie.',
        'Nie opłaca się też, gdy obieg jest w praktyce prowadzony przez zewnętrzne biuro rachunkowe, które ma własne narzędzia. Wtedy rozsądniej zacząć od rozmowy z biurem, co już robi z danymi z KSeF, zamiast budować równoległy system po swojej stronie.',
        'Sens zaczyna się przy dużej liczbie dostawców, wielu projektach albo miejscach powstawania kosztów, częstych zakupach z zagranicy i tam, gdzie dziś ktoś spędza kilka dni w miesiącu na dopasowywaniu faktur do zamówień. Jak podejść do tego krok po kroku, opisaliśmy w przewodniku o wdrażaniu AI w firmie.',
      ],
    },
    {
      heading: 'Czego ten tekst nie rozstrzyga?',
      paragraphs: [
        'Nie mówi, jak zaksięgować konkretny wydatek, jak rozliczyć fakturę wystawioną w trybie awaryjnym ani co zrobić z fakturą, która trafiła do Was przez KSeF, choć niczego nie zamawialiście. To pytania do księgowej albo doradcy podatkowego. Agent może taką sprawę wychwycić i opisać, ale decyzja podatkowa nie należy ani do niego, ani do nas.',
        'Nie wiemy też, jak urzędy skarbowe będą w praktyce podchodzić do błędów w pierwszym roku pełnego KSeF, i nie będziemy udawać, że wiemy. Skoro kary przesunięto, 2027 będzie rokiem, w którym da się spokojnie poukładać obieg. Lepiej wykorzystać go na to niż czekać na 2028.',
      ],
    },
  ],
  howTo: {
    title: 'Jak sprawdzić, czy obieg faktur po KSeF warto automatyzować',
    steps: [
      {
        name: 'Policz, ile faktur kosztowych przychodzi miesięcznie',
        text: 'Osobno te z KSeF i osobno dokumenty spoza systemu: faktury zagraniczne, paragony, rachunki z delegacji. Te drugie to miejsce, gdzie odczyt dokumentu przez AI ma sens.',
      },
      {
        name: 'Sprawdź, co już robi Wasz program księgowy',
        text: 'Czy sam pobiera faktury z KSeF, jak często, czy podpowiada dekretację, czy obsługuje numer KSeF w przelewach. Czego program nie robi, to kandydat do automatyzacji.',
      },
      {
        name: 'Zmierz czas na dekretację i dopasowanie do zamówień',
        text: 'Ile godzin w miesiącu ktoś spędza na przypisywaniu kosztów do kont i projektów oraz na szukaniu zamówienia do faktury. To zwykle większa pozycja niż samo wprowadzanie danych.',
      },
      {
        name: 'Wypisz, kto zatwierdza płatności i na jakiej podstawie',
        text: 'Agent przygotowuje propozycje, ale ktoś musi je zatwierdzać. Jeśli dziś nie ma jasnej ścieżki akceptacji, warto ją ustalić niezależnie od automatyzacji.',
      },
      {
        name: 'Porównaj koszt z oszczędnością',
        text: 'Godziny pomnożone przez koszt pracy, zestawione z kosztem wdrożenia i utrzymania. Jeśli wychodzi na styk, zostańcie przy regułach w programie księgowym.',
      },
    ],
  },
  faq: [
    {
      question: 'Od kiedy wszystkie firmy muszą wystawiać faktury w KSeF?',
      answer:
        'Duże firmy, ze sprzedażą powyżej 200 mln zł z VAT w 2024 roku, od 1 lutego 2026, pozostałe od 1 kwietnia 2026. Do końca 2026 roku poza KSeF można jeszcze wystawiać faktury, jeśli ich miesięczna wartość z VAT nie przekracza 10 000 zł, oraz faktury z kas rejestrujących. Od 1 stycznia 2027 te wyjątki wygasają.',
    },
    {
      question: 'Czy kary za KSeF zostały przesunięte na 2028 rok?',
      answer:
        'Tak, ustawa przesuwająca kary z art. 106ni ustawy o VAT na 1 stycznia 2028 została podpisana 16 grudnia 2026 i ma wejść w życie 31 grudnia. Na dzień 24 grudnia nie potwierdziliśmy jeszcze jej publikacji w Dzienniku Ustaw. Przesunięcie nie dotyczy obowiązku korzystania z KSeF ani odpowiedzialności karnej skarbowej.',
    },
    {
      question: 'Czy do faktur z KSeF potrzebne jest AI?',
      answer:
        'Do samego odczytu danych nie. Faktura z KSeF to ustrukturyzowany plik XML i zwykły program odczyta z niego NIP, kwoty i stawki bez błędów. AI przydaje się dalej: przy dekretacji, dopasowaniu faktury do zamówienia, wyłapywaniu nietypowych faktur i przy dokumentach spoza KSeF, na przykład fakturach zagranicznych i paragonach.',
    },
    {
      question: 'Czy można odrzucić fakturę, która przyszła przez KSeF?',
      answer:
        'KSeF nie przewiduje akceptacji faktury przez odbiorcę, faktura jest uznana za otrzymaną w momencie nadania jej numeru. Co zrobić z fakturą, której się nie spodziewaliście, trzeba ustalić z księgową lub doradcą. Agent może takie faktury oznaczać i wstrzymywać płatność do wyjaśnienia, ale nie rozstrzyga sprawy podatkowo.',
    },
    {
      question: 'Co z fakturami od zagranicznych dostawców?',
      answer:
        'KSeF nie służy do raportowania zakupów od zagranicznych dostawców, więc takie faktury dalej przychodzą jako PDF lub papier. To jedno z miejsc, gdzie agent odczytujący dokumenty ma najwięcej pracy, zwłaszcza gdy faktury są w różnych językach i układach.',
    },
    {
      question: 'Czy prowadzicie księgowość albo doradztwo w sprawie KSeF?',
      answer:
        'Nie. Jesteśmy firmą technologiczną: budujemy agentów, którzy przetwarzają dokumenty i uzupełniają systemy, z akceptacją człowieka na końcu. Kwestie podatkowe i księgowe zostają po stronie Waszej księgowej, biura rachunkowego albo doradcy podatkowego.',
    },
  ],
  related: [
    { label: 'Automatyzacja procesów AI', href: '/uslugi/automatyzacja-procesow-ai' },
    { label: 'Kalkulator ROI automatyzacji', href: '/kalkulator' },
    { label: 'Jak wdrożyć AI w firmie krok po kroku', href: '/blog/jak-wdrozyc-ai-w-firmie' },
    { label: 'RODO a chatbot i voicebot: gdzie trafiają dane', href: '/blog/rodo-a-chatbot-i-voicebot' },
    { label: 'Ile kosztuje wdrożenie AI', href: '/cennik' },
  ],
  sources: [
    { label: 'Ministerstwo Finansów, Od kiedy trzeba wystawiać faktury w KSeF', href: 'https://ksef.podatki.gov.pl/od-kiedy-trzeba-wystawiac-faktury-w-ksef/' },
    { label: 'Ministerstwo Finansów, Sprzedaż poniżej 10 000 zł', href: 'https://ksef.podatki.gov.pl/ponizej-10-000-zl/' },
    { label: 'Ministerstwo Finansów, Pytania i odpowiedzi KSeF 2.0', href: 'https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/' },
    { label: 'Prezydent RP, ustawy podpisane w grudniu 2026 r. (druk 3245)', href: 'https://www.prezydent.pl/prawo/ustawy-podpisane/ustawy-podpisane-w-grudniu-2026-r,132344' },
  ],
  ctaHeading: 'Sprawdźmy, co w Waszym obiegu faktur warto oddać agentowi',
  ctaSub:
    'Na bezpłatnej konsultacji przejrzymy, co robi dziś Wasz program księgowy z danymi z KSeF i gdzie zostaje ręczna praca. Jeśli wyjdzie, że wystarczą reguły bez AI, też to powiemy.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
