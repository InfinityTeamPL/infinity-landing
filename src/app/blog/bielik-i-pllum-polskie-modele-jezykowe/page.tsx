import type { Metadata } from 'next';
import BlogArticle, { BlogArticleContent } from '@/components/BlogArticle';

export const metadata: Metadata = {
  title: 'Bielik i PLLuM: polskie modele językowe w firmie',
  description:
    'Czym są Bielik i PLLuM, które ich wersje wolno używać komercyjnie i kiedy polski model na własnym serwerze ma sens, a kiedy lepszy jest duży model z API.',
  alternates: { canonical: '/blog/bielik-i-pllum-polskie-modele-jezykowe' },
  openGraph: {
    url: '/blog/bielik-i-pllum-polskie-modele-jezykowe',
    title: 'Bielik i PLLuM: polskie modele językowe w firmie',
    description:
      'Wersje, rozmiary i licencje Bielika i PLLuM w 2026 roku. Które są tylko do badań i kiedy polski model na własnym serwerze wygrywa z dużym modelem z API.',
    type: 'article',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

const content: BlogArticleContent = {
  path: '/blog/bielik-i-pllum-polskie-modele-jezykowe',
  title: 'Bielik i PLLuM: polskie modele językowe w firmie',
  description:
    'Czym są Bielik i PLLuM, które ich wersje wolno używać komercyjnie i kiedy polski model na własnym serwerze ma sens, a kiedy lepszy jest duży model z API.',
  datePublished: '2026-12-09',
  dateModified: '2026-12-24',
  sections: [
    {
      paragraphs: [
        'Coraz częściej słyszymy od klientów to samo pytanie: skoro są polskie modele językowe, to czemu nie użyć ich zamiast amerykańskich? Pytanie jest dobre, tylko odpowiedź rzadko brzmi „tak” albo „nie”. Częściej brzmi „do tego zadania tak, do tamtego raczej nie”.',
        'Ten tekst porządkuje stan na grudzień 2026. Czym są Bielik i PLLuM, kto je rozwija, jakie są dostępne wersje i rozmiary, na jakich licencjach. Licencjom poświęcamy więcej miejsca, niż się pewnie spodziewacie, bo w rodzinie PLLuM część modeli wolno używać wyłącznie do badań, a nazwy różnią się czasem jedną wstawką w środku.',
        'Wszystkie wersje i licencje poniżej sprawdziliśmy na kartach modeli w serwisie Hugging Face i na stronach projektów. Te rzeczy zmieniają się co kilka miesięcy, więc przed decyzją zajrzyjcie do źródła jeszcze raz. Nie jesteśmy kancelarią: jak licencja ma zdecydować o projekcie, pokażcie ją prawnikowi.',
      ],
    },
    {
      heading: 'Czym jest Bielik i kto go rozwija?',
      paragraphs: [
        'Bielik to otwarta rodzina modeli językowych nastawionych na polski. Rozwija ją Fundacja SpeakLeash razem z Akademickim Centrum Komputerowym Cyfronet AGH i społecznością wolontariuszy. Modele trenowano na superkomputerach Athena i Helios w Cyfronecie, a najnowszą wersję także w ramach unijnej fabryki AI Gaia, finansowanej przez EuroHPC.',
        'Flagowy model to Bielik 11B, czyli około 11 miliardów parametrów. Najnowsza wersja na Hugging Face to Bielik-11B-v3.2-Instruct, wcześniej była v3.1. Model jest wielojęzyczny, ale z wyraźnym naciskiem na polski. Obok niego rodzina obejmuje mniejsze modele i narzędzia pomocnicze:',
      ],
      bullets: [
        'Bielik v3 Small w rozmiarach 1.5B i 4.5B, do zadań, w których liczy się szybkość i skromny sprzęt.',
        'Bielik-Minitron 7B, czyli skompresowana wersja modelu 11B.',
        'Bielik Guard (nazywany też Sójką), małe klasyfikatory od 0.1B do 0.5B do moderacji treści po polsku.',
        'Bielik SPLADE, modele do wyszukiwania, przydatne przy budowie wyszukiwarki po dokumentach.',
      ],
    },
    {
      paragraphs: [
        'Licencja jest prosta: modele Bielik udostępniane są na Apache 2.0, a strona projektu wprost pisze, że pozwala to na zastosowania komercyjne bez opłat licencyjnych. Niektóre repozytoria na Hugging Face wymagają przed pobraniem zaakceptowania warunków dostępu, ale sama licencja się od tego nie zmienia.',
        'Jedna rzecz, o której karta modelu 11B v3.2 mówi uczciwie i którą warto przeczytać: model nie ma własnych mechanizmów moderacji i może podawać nieprawdziwe informacje. To nie jest wada Bielika, tak samo jest z każdym modelem tej wielkości. Ale znaczy to, że nie stawia się go przed klientem bez dodatkowych zabezpieczeń.',
      ],
    },
    {
      heading: 'Czym jest PLLuM i skąd się wziął?',
      paragraphs: [
        'PLLuM to rodzina modeli rozwijana za publiczne pieniądze, z myślą o polskiej administracji. Projekt zaczęło konsorcjum polskich instytucji naukowych pod kierunkiem Politechniki Wrocławskiej. Pierwsze modele, w wariantach 8B i 70B, NASK ogłosił publicznie 24 lutego 2025.',
        'Później projekt przekształcił się w konsorcjum HIVE AI, którym kieruje NASK. Według strony NASK tworzy je osiem podmiotów: NASK, AGH, Centralny Ośrodek Informatyki, Instytut Podstaw Informatyki PAN, Instytut Slawistyki PAN, OPI PIB, Politechnika Wrocławska i Uniwersytet Łódzki. Ministerstwo Cyfryzacji rozwija rodzinę PLLuM razem z tym konsorcjum.',
        'W listopadzie 2025 zespół opublikował pracę opisującą rodzinę PLLuM (arXiv 2511.03823). Podaje w niej korpus treningowy około 140 miliardów tokenów polskiego tekstu, 77 tysięcy przykładów instrukcji i 100 tysięcy przykładów do dostrajania preferencji. Ta skala jest mała w porównaniu z dużymi modelami komercyjnymi, ale za to dane są opisane i ich pochodzenie jest kontrolowane.',
        'W maju 2026 ministerstwo ogłosiło udostępnienie 11 nowych modeli w czterech rozmiarach: 4B, 8B, 12B i 70B. Na Hugging Face mają w nazwie oznaczenie 2512. Według komunikatu modele PLLuM działają już przy rozmowach w aplikacji mObywatel, a wersje 8B i 12B ministerstwo poleca jako silnik systemów RAG, czyli odpowiadania na podstawie własnych dokumentów.',
      ],
    },
    {
      heading: 'Które modele PLLuM można używać w firmie?',
      paragraphs: [
        'Tu trzeba uważać. PLLuM nie ma jednej licencji, tylko kilka, zależnie od modelu bazowego i danych treningowych. Na Hugging Face organizacja CYFRAGOVPL ma osobne kolekcje: „PLLuM Open-source”, w której opis mówi o dopuszczonym użyciu komercyjnym, oraz „PLLuM Non-commercial”, gdzie użycie komercyjne jest zakazane, a modele służą wyłącznie do badań. Stan na grudzień 2026, według kart modeli:',
      ],
      bullets: [
        'PLLuM-4B (base, instruct, chat, wersja 2512): licencja Apache 2.0, model zbudowany na Gemma 3 od Google. Przed użyciem w produkcie warto przeczytać też warunki modelu bazowego.',
        'PLLuM-12B (wersje 2412 i 2512, bez „nc” w nazwie): Apache 2.0, zbudowany na Mistral-Nemo. Wersja 12B-instruct-2512 jest w kolekcji z użyciem komercyjnym.',
        'PLLuM-8x7B z pierwszej generacji (bez „nc”): Apache 2.0, zbudowany na Mixtral 8x7B.',
        'Llama-PLLuM-8B i Llama-PLLuM-70B: licencja Llama 3.1 od Mety. Komercyjnie wolno, ale z warunkami: trzeba wyraźnie oznaczyć produkt napisem „Built with Llama”, nazwa udostępnianego modelu pochodnego ma zaczynać się od „Llama”, a serwisy z ponad 700 milionami aktywnych użytkowników miesięcznie potrzebują osobnej zgody Mety.',
        'Wszystko z „nc” w nazwie, na przykład PLLuM-12B-nc-instruct-2412 albo PLLuM-12b-nc-instruct-2507: nie do użytku komercyjnego. Wersje 2412 są na licencji CC-BY-NC-4.0, wersje 2507 na własnej licencji PLLuM, a kolekcja dopuszcza je tylko do badań.',
      ],
    },
    {
      paragraphs: [
        'Praktyczna zasada: zanim ktokolwiek w firmie pobierze model PLLuM, niech sprawdzi, czy w nazwie nie ma „nc”, i niech otworzy zakładkę z licencją na karcie modelu. Skąd w ogóle wersje „nc”? Karta modelu podaje, że z około 150 miliardów tokenów treningowych tylko około 28 miliardów można wykorzystać w modelach w pełni otwartych, także komercyjnie. Modele „nc” korzystają z szerszego zbioru i dlatego zostały ograniczone do badań. Do produktu się nie nadają, nawet jeśli w testach wypadną lepiej.',
      ],
    },
    {
      heading: 'Jaki rozmiar wybrać i na czym go uruchomić?',
      paragraphs: [
        'Rozmiar modelu przekłada się wprost na sprzęt i na koszt. Najmniejsze modele, jak Bielik 1.5B czy PLLuM-4B, ruszą na skromnej maszynie, ale do swobodnej rozmowy z klientem są za słabe. Dobrze radzą sobie z wąskim, powtarzalnym zadaniem, najlepiej po dostrojeniu na własnych przykładach. Tak zresztą opisuje je samo ministerstwo przy PLLuM-4B.',
        'Środek stawki, czyli Bielik 11B, PLLuM-8B i PLLuM-12B, to rozsądny kompromis. Potrzebują porządnej karty graficznej, ale dostępne są wersje skwantyzowane (u Bielika między innymi GGUF, AWQ i FP8), które zmniejszają wymagania kosztem niewielkiej utraty jakości. Do uruchomienia wystarczą popularne narzędzia: Ollama, LM Studio, llama.cpp albo vLLM na serwerze.',
        'PLLuM-70B to już inna liga sprzętowa. Według ministerstwa radzi sobie ze złożonymi zadaniami bez dodatkowego dostosowania, ale wymaga serwera z kilkoma mocnymi kartami albo wynajętej maszyny w chmurze. Dla małej firmy rzadko się to spina finansowo, chyba że wolumen zapytań jest naprawdę duży.',
      ],
    },
    {
      heading: 'Kiedy polski model ma sens w firmie?',
      paragraphs: [
        'Najmocniejszy argument za Bielikiem albo PLLuM to nie jakość polszczyzny. To kontrola nad danymi. Model, który działa na Waszym serwerze albo w polskiej serwerowni, nie wysyła treści rozmów ani dokumentów do zewnętrznego dostawcy. Przy RODO znika wtedy cały wątek transferu danych poza Europejski Obszar Gospodarczy, który szerzej opisaliśmy w tekście o chatbotach i voicebotach.',
        'Konkretne sytuacje, w których poważnie bralibyśmy polski model pod uwagę:',
      ],
      bullets: [
        'Dane, które nie mogą wyjść poza firmę: dokumentacja medyczna, akta spraw, dane kadrowe, tajemnica przedsiębiorstwa. Tu model na własnym sprzęcie bywa jedyną opcją, którą zaakceptuje dział prawny.',
        'RAG na polskich dokumentach, czyli odpowiadanie na pytania na podstawie regulaminów, procedur czy umów. Model nie musi wtedy wszystkiego wiedzieć, ma dobrze przeczytać to, co dostanie. Średni model z porządną wyszukiwarką potrafi tu wystarczyć.',
        'Duży, powtarzalny wolumen prostych zadań: klasyfikacja zgłoszeń, streszczanie, wyciąganie pól z pism. Przy dziesiątkach tysięcy zapytań dziennie własny serwer może wyjść taniej niż płacenie za każdy token.',
        'Teksty urzędowe i administracyjne. PLLuM był trenowany z myślą o nich, a komunikat ministerstwa wymienia ponad 20 gatunków tekstów urzędowych, z którymi model ma sobie radzić.',
        'Moderacja treści po polsku. Bielik Guard to mały klasyfikator, który można postawić przed dowolnym modelem, także komercyjnym.',
      ],
    },
    {
      paragraphs: [
        'Uczciwie trzeba dodać koszt, o którym rzadko się mówi. Własny model to własny serwer, aktualizacje, monitoring i ktoś, kto o to dba. Przy małym ruchu prawie zawsze wychodzi drożej niż płacenie za API. Oszczędność pojawia się dopiero przy dużym wolumenie albo wtedy, gdy alternatywą jest brak zgody na projekt w ogóle.',
      ],
    },
    {
      heading: 'Kiedy lepszy będzie duży model komercyjny?',
      paragraphs: [
        'Polskie modele mają kilkanaście miliardów parametrów, rzadziej 70. Producenci największych modeli komercyjnych zwykle nie podają ich rozmiarów, ale wszystko wskazuje, że są znacznie większe i trenowane na dużo większych zbiorach danych. Ta różnica wychodzi przy zadaniach trudniejszych niż przeczytanie dokumentu i odpowiedź.',
        'Mówimy tu o trzech rzeczach. Po pierwsze rozumowanie w kilku krokach: sprawdzenie warunków, porównanie opcji, wyciągnięcie wniosku z kilku źródeł naraz. Po drugie praca z narzędziami, czyli to, co robi agent AI: sprawdza kalendarz, zakłada zgłoszenie w systemie, wysyła potwierdzenie i pilnuje, żeby wszystko wydarzyło się w dobrej kolejności. Małe modele radzą sobie z tym wyraźnie gorzej, częściej mylą parametry albo gubią wątek. Po trzecie ogólna jakość w długiej, nieprzewidywalnej rozmowie z klientem, która potrafi w trzech zdaniach skoczyć z reklamacji na pytanie o fakturę.',
        'Jest też argument mniej oczywisty: duże modele komercyjne całkiem dobrze piszą po polsku. Przewaga polskich modeli w samej polszczyźnie jest dziś mniejsza, niż sugerują nagłówki. Widać ją raczej w niuansach, w języku urzędowym, w polskich realiach prawnych, niż w poprawności zdań.',
        'Kwestię danych da się też rozwiązać inaczej niż własnym modelem. Wielu dostawców oferuje przetwarzanie w Unii, umowy powierzenia i zobowiązanie, że dane nie trafią do treningu. Dla części firm to wystarcza. Dla części nie, i wtedy wracamy do poprzedniej sekcji.',
      ],
    },
    {
      heading: 'Jak my podchodzimy do wyboru modelu?',
      paragraphs: [
        'Agentów piszemy sami, na Vercel AI SDK, a w agentach głosowych za mowę odpowiada ElevenLabs. Model językowy jest w tym układzie jednym z elementów i dobieramy go do zadania, a nie odwrotnie.',
        'Nie zaczynamy od pytania „jaki model”. Zaczynamy od tego, jakie dane agent zobaczy, gdzie mogą być przetwarzane i co dokładnie ma robić. Jeśli tylko odpowiada na pytania z dokumentów, wybór jest szeroki. Jeśli ma samodzielnie wykonywać czynności w kilku systemach, poprzeczka jakości idzie w górę. Jeśli dane nie mogą opuścić firmy, lista się skraca, zanim zaczniemy porównywać wyniki.',
        'Potem robimy test na prawdziwych przykładach klienta, a nie na publicznych rankingach. Trzydzieści, pięćdziesiąt typowych pytań, kilka trudnych przypadków, porównanie odpowiedzi. Zwykle po takim teście decyzja jest oczywista i nie trzeba się kłócić o to, który model jest „najlepszy”.',
      ],
    },
  ],
  howTo: {
    title: 'Jak sprawdzić, czy polski model wystarczy w Waszym projekcie',
    steps: [
      {
        name: 'Ustal, gdzie mogą być przetwarzane dane',
        text: 'Jeśli dział prawny wyklucza wysyłanie treści do zewnętrznego dostawcy, zostaje model na własnym serwerze albo u dostawcy w Polsce. To zawęża wybór, zanim zaczniecie porównywać jakość.',
      },
      {
        name: 'Sprawdź licencję konkretnego modelu',
        text: 'Otwórz kartę modelu na Hugging Face i przeczytaj licencję. W PLLuM omijaj wszystko z „nc” w nazwie. Przy modelach Llama-PLLuM uwzględnij warunki licencji Llama 3.1.',
      },
      {
        name: 'Zbierz kilkadziesiąt prawdziwych pytań',
        text: 'Weź pytania od klientów albo pracowników, z których agent ma korzystać, razem z poprawnymi odpowiedziami. Dodaj kilka trudnych i nietypowych przypadków.',
      },
      {
        name: 'Porównaj odpowiedzi kilku modeli',
        text: 'Puść te same pytania przez polski model i przez duży model komercyjny, w tej samej konfiguracji wyszukiwania. Oceniajcie poprawność merytoryczną, a nie sam styl.',
      },
      {
        name: 'Policz koszt przy prawdziwym wolumenie',
        text: 'Zestaw koszt serwera i utrzymania z kosztem API przy Waszej liczbie zapytań. Przy małym ruchu API zwykle wygrywa, przy dużym może być odwrotnie.',
      },
    ],
  },
  faq: [
    {
      question: 'Czy Bielika można używać komercyjnie?',
      answer:
        'Tak. Modele Bielik są udostępniane na licencji Apache 2.0, a strona projektu wprost pisze, że pozwala to na zastosowania komercyjne bez opłat licencyjnych. Część repozytoriów wymaga przed pobraniem zaakceptowania warunków dostępu na Hugging Face.',
    },
    {
      question: 'Czy każdy model PLLuM nadaje się do użytku w firmie?',
      answer:
        'Nie. Modele z „nc” w nazwie są tylko do badań: wersje 2412 na licencji CC-BY-NC-4.0, wersje 2507 na licencji PLLuM. Komercyjnie można używać m.in. PLLuM-4B i PLLuM-12B na Apache 2.0 oraz Llama-PLLuM-8B i 70B na licencji Llama 3.1, która ma własne warunki.',
    },
    {
      question: 'Czy polski model jest lepszy po polsku niż ChatGPT czy Claude?',
      answer:
        'W samej poprawności zdań różnica jest dziś mała, bo duże modele komercyjne dobrze piszą po polsku. Polskie modele mogą wygrywać w niuansach, w języku urzędowym i w polskich realiach. Przy rozumowaniu w kilku krokach i pracy z narzędziami przewagę mają zwykle duże modele komercyjne.',
    },
    {
      question: 'Na jakim sprzęcie uruchomić Bielika albo PLLuM?',
      answer:
        'Małe modele (1.5B, 4B) ruszą na skromnej maszynie. Modele 8B do 12B potrzebują porządnej karty graficznej, choć wersje skwantyzowane obniżają wymagania. PLLuM-70B wymaga serwera z kilkoma mocnymi kartami albo maszyny w chmurze. Do uruchomienia służą m.in. Ollama, LM Studio, llama.cpp i vLLM.',
    },
    {
      question: 'Czy własny model rozwiązuje sprawę RODO?',
      answer:
        'Rozwiązuje jeden wątek: dane nie trafiają do zewnętrznego dostawcy modelu ani poza EOG. Reszta obowiązków zostaje, czyli podstawa przetwarzania, okres przechowywania, informacja dla klientów. Szerzej piszemy o tym w tekście o RODO w chatbotach i voicebotach.',
    },
  ],
  related: [
    { label: 'RODO a chatbot i voicebot: gdzie trafiają dane z rozmów', href: '/blog/rodo-a-chatbot-i-voicebot' },
    { label: 'Słownik AI: LLM, RAG, halucynacja i reszta pojęć', href: '/slownik' },
    { label: 'Chatbot AI dla firm', href: '/uslugi/chatbot-ai' },
    { label: 'Agent AI a chatbot', href: '/blog/agent-ai-a-chatbot' },
    { label: 'Ile kosztuje wdrożenie AI', href: '/cennik' },
  ],
  sources: [
    { label: 'Karta modelu Bielik-11B-v3.2-Instruct, Hugging Face', href: 'https://huggingface.co/speakleash/Bielik-11B-v3.2-Instruct' },
    { label: 'Strona projektu Bielik', href: 'https://bielik.ai/' },
    { label: 'Modele PLLuM Ministerstwa Cyfryzacji, Hugging Face', href: 'https://huggingface.co/CYFRAGOVPL' },
    { label: 'Karta modelu PLLuM-12B-nc-instruct-2412, Hugging Face', href: 'https://huggingface.co/CYFRAGOVPL/PLLuM-12B-nc-instruct-2412' },
    { label: 'Ministerstwo Cyfryzacji, premiera PLLuM, 24 lutego 2025', href: 'https://www.gov.pl/web/cyfryzacja/polska-buduje-wlasna-sztuczna-inteligencje--pllum-gotowy-do-dzialania' },
    { label: 'Ministerstwo Cyfryzacji, 11 nowych modeli PLLuM, maj 2026', href: 'https://www.gov.pl/web/cyfryzacja/wiecej-szybciej-po-polsku-rodzina-modeli-pllum-sie-powieksza' },
    { label: 'PLLuM: A Family of Polish Large Language Models, arXiv 2511.03823', href: 'https://arxiv.org/abs/2511.03823' },
    { label: 'Licencja Llama 3.1', href: 'https://www.llama.com/llama3_1/license/' },
  ],
  ctaHeading: 'Pomożemy dobrać model do Waszych danych',
  ctaSub:
    'Jeśli zastanawiacie się, czy w Waszym projekcie wystarczy model na własnym serwerze, czy lepiej sięgnąć po duży model z API, porozmawiajmy. Pierwsza konsultacja jest bezpłatna.',
};

export default function Page() {
  return <BlogArticle content={content} />;
}
