import Link from 'next/link';
import {
  NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Wiersz, ZobaczTakze, style,
} from '@/components/wspolne';

/* =========================================================
   /case-studies — „Realizacje": prawdziwe wdrożenia i produkty.
   Trzy z publicznymi demami (demo transportowe, Superkadrowa, ClawLabs),
   jedno wdrożenie pod NDA. Server component, zero zdjęć stockowych,
   zero zmyślonych metryk.
   ========================================================= */

const BASE = 'https://www.infinityteam.io';

type Realizacja = {
  id: string;
  sector: string;
  client: string;
  badge: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  demo: { label: string; href: string } | null;
  related: { label: string; href: string };
};

const REALIZACJE: Realizacja[] = [
  {
    id: 'pks-gryfice',
    sector: 'Transport autobusowy',
    client: 'Nasze własne demo. Przewoźnik nie jest naszym klientem',
    badge: 'Nasze demo',
    title: 'Głosowy asystent AI na publicznych rozkładach jazdy',
    problem:
      'Chcieliśmy pokazać agenta głosowego na czymś, co każdy może kliknąć i od razu sprawdzić, czy odpowiedź jest prawdziwa. Rozkłady jazdy pasowały idealnie: dane są publiczne, pytanie proste, a kłamstwo widać w sekundę. Wzięliśmy więc jawne rozkłady regionalnego przewoźnika.',
    solution:
      'Głosowy asystent AI działający w przeglądarce w trybie push-to-talk (stack: ElevenLabs Conversational AI). Zna rozkłady z 6 przystanków, łącznie 276 odjazdów. Podaje godziny i dni kursowania, przy każdej odpowiedzi cytuje źródło i mówi wprost, gdy czegoś nie wie. To nasza prezentacja techniczna, zbudowana z własnej inicjatywy. Przewoźnik jej nie zamawiał i nie jest z nami związany.',
    result:
      'Demo jest publiczne. Wystarczy wejść na stronę, przytrzymać przycisk i zapytać o kurs własnymi słowami. Odpowiedź głosem przychodzi w kilka sekund, bez czekania na połączenie i bez drzewka „wciśnij 1". Zakres jest wąski i lepiej powiedzieć to od razu: dane są statyczne, agent nie zna opóźnień, nie sprzeda biletu i nie obsłuży innych miast. Ma pokazać, jak brzmi taka rozmowa, a nie udawać systemu przewoźnika.',
    demo: { label: 'Zobacz demo', href: 'https://pks-gryfice-demo.vercel.app/' },
    related: { label: 'Zobacz usługę: Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
  },
  {
    id: 'superkadrowa-janina',
    sector: 'Kadry i płace',
    client: 'Superkadrowa: produkt własny na naszej platformie ClawLabs',
    badge: 'Na produkcji',
    title: 'Superkadrowa (Janina): wirtualna kadrowa AI z polskim prawem pracy',
    problem:
      'Kadry i płace to ciągłe pilnowanie terminów ZUS i PIT, zmieniające się przepisy i powtarzalne dokumenty. Sprawdzanie każdej zmiany w prawie zajmuje czas, a pomyłka w terminie kosztuje.',
    solution:
      'Janina to wirtualna kadrowa AI, która rozmawia głosem lub na czacie po polsku, cytuje konkretne artykuły Kodeksu pracy i weryfikuje, czy przepis jest aktualny. Jej baza to 40+ aktów prawnych, 900+ dokumentów, 13 opracowań orzecznictwa Sądu Najwyższego, 17 wzorów dokumentów i 100+ zestawów danych GUS. Generuje dokumenty do druku (świadectwa, wypowiedzenia, wnioski) i pilnuje kalendarza terminów ZUS, PIT i PFRON.',
    result:
      'Każda firma dostaje osobną instancję na serwerze w UE. Demo głosowe działa bez logowania, więc z Janiną porozmawiasz od razu po wejściu na stronę. Granica jest jasna: Janina przygotowuje dokument i pokazuje podstawę prawną, ale nie podpisuje się pod decyzją. Odpowiedzialność zostaje po stronie firmy i jej kadrowej. Przy nietypowych sprawach, na przykład sporze z pracownikiem, Janina odsyła do człowieka zamiast improwizować.',
    demo: { label: 'Zobacz demo', href: 'https://superkadrowa.vercel.app' },
    related: { label: 'Zobacz usługę: Automatyzacja HR', href: '/uslugi/automatyzacja-hr' },
  },
  {
    id: 'gospodarstwo-rolne',
    sector: 'Rolnictwo',
    client: 'Klient: Gospodarstwo rolne (wdrożenie pod NDA)',
    badge: 'Na produkcji',
    title: 'Aplikacja AI do zarządzania gospodarstwem rolnym',
    problem:
      'Zarządzanie gospodarstwem to wiele decyzji naraz, a gotowe narzędzia rzadko przystają do realiów konkretnego gospodarstwa. Dane są rozproszone, a część rzeczy trzyma się w zeszycie i w głowie.',
    solution:
      'Aplikacja AI zbudowana na miarę, która wspiera codzienne decyzje i zarządzanie gospodarstwem: od zebranych w jednym miejscu danych po podpowiedzi w bieżącej pracy. Nie kupiliśmy gotowego produktu i nie dopasowaliśmy go na siłę, bo w tym przypadku to by nie zadziałało.',
    result:
      'Aplikacja działa produkcyjnie i rozwijamy ją razem z właścicielem, a zakres rośnie w miarę tego, jak sprawdza się w polu. Więcej nie napiszemy i to nie jest kokieteria: umowa obejmuje NDA, więc nazwy, liczb ani zrzutów ekranu tu nie zobaczysz. Na rozmowie możemy opowiedzieć o samym podejściu i o tym, co poszło nie tak po drodze.',
    demo: null,
    related: { label: 'Zobacz usługę: Automatyzacja procesów AI', href: '/uslugi/automatyzacja-procesow-ai' },
  },
  {
    id: 'clawlabs',
    sector: 'SaaS, hosting agentów AI',
    client: 'ClawLabs: produkt własny Infinity Tech Group sp. z o.o.',
    badge: 'Na produkcji',
    title: 'ClawLabs, platforma managed hostingu agentów AI',
    problem:
      'Firmy chcą korzystać z agentów AI zbudowanych na open-source OpenClaw, ale samodzielne utrzymanie to serwery, aktualizacje, bezpieczeństwo kluczy API i integracje z kanałami komunikacji. Praca na cały zespół.',
    solution:
      'ClawLabs to managed hosting agentów AI: agent startuje w ok. 60 sekund, każdy na własnym VPS-ie w izolowanym kontenerze. Do dyspozycji 13 kanałów komunikacji, 35+ modeli AI (Claude, GPT, Gemini, modele lokalne) i BYOK, czyli własne klucze API szyfrowane AES-256-GCM. Do wyboru chmura w UE u Hetznera albo instalacja on-premise. Certyfikat ISO 27001 ma dostawca infrastruktury, Hetzner, nie my. ClawLabs stoi na otwartym OpenClaw, ale nie jesteśmy oficjalnym partnerem tego projektu.',
    result:
      'Platforma działa komercyjnie w abonamencie (aktualny cennik jest na clawlabs.pro), z płatnościami Stripe i polską fakturą VAT. Na ClawLabs działa m.in. Superkadrowa. Model BYOK ma jedną konsekwencję, o której warto wiedzieć przed założeniem konta: za zużycie modeli płacisz bezpośrednio ich dostawcom, a nasz abonament pokrywa infrastrukturę i utrzymanie. I jeszcze jedno, bo pytają o to często. ClawLabs to narzędzie do samodzielnej pracy, konfigurację robisz sam. Jeśli wolisz, żeby ktoś poukładał to za Ciebie, mówimy już o wdrożeniu agencyjnym i innej półce cenowej.',
    demo: { label: 'Zobacz stronę', href: 'https://clawlabs.pro' },
    related: { label: 'Zobacz: Cennik wdrożeń AI', href: '/cennik' },
  },
];

const RELATED_LINKS = [
  { label: 'Agent głosowy AI', href: '/uslugi/agent-glosowy-ai' },
  { label: 'Chatbot AI dla firm', href: '/uslugi/chatbot-ai' },
  { label: 'Automatyzacja procesów AI', href: '/uslugi/automatyzacja-procesow-ai' },
  { label: 'Automatyzacja HR', href: '/uslugi/automatyzacja-hr' },
  { label: 'Cennik wdrożeń AI', href: '/cennik' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Strona główna', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Realizacje', item: `${BASE}/case-studies` },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Realizacje: wdrożenia agentów AI',
      itemListElement: REALIZACJE.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: r.title,
          description: r.solution,
          url: `${BASE}/case-studies#${r.id}`,
          ...(r.demo ? { sameAs: r.demo.href } : {}),
        },
      })),
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <Podstrona tutaj="Realizacje" dane={jsonLd}>
      <NaglowekStrony
        dlugi
        tytul="Realizacje: wdrożenia agentów AI i nasze własne dema"
        lead="Cztery projekty i jedno zastrzeżenie na start. Dwa z nich to nasze własne produkty (Superkadrowa i platforma ClawLabs), jeden to wdrożenie u klienta pod NDA, a asystent z rozkładami przewoźnika jest naszym demo, nie zleceniem. Przewoźnik nie jest naszym klientem i nie chcemy, żeby ktokolwiek wyczytał tu coś innego. Trzy z czterech możesz kliknąć i sprawdzić sam. Nie znajdziesz tu wymyślonych procentów ani logotypów firm, z którymi nigdy nie pracowaliśmy."
      >
        <Przycisk href="/#kontakt">Umów bezpłatną konsultację</Przycisk>
        <Przycisk href="/cennik" wariant="obrys">Sprawdź cennik wdrożeń</Przycisk>
      </NaglowekStrony>

      <div className={style.wiersz}>
        {REALIZACJE.map((r) => (
          <article key={r.id} id={r.id} className={style.realizacja}>
            <div>
              <div className={style.realizacjaMeta}>
                <span className={style.mono}>{r.sector}</span>
                <span className={style.plakietka}>{r.badge}</span>
              </div>
              <h2 className={style.h2Wiersz}>{r.title}</h2>
              <p className={style.modulOpis}>{r.client}</p>
            </div>
            <div>
              <div className={style.realizacjaCzesc}>
                <h3 className={style.h3}>Problem</h3>
                <p>{r.problem}</p>
              </div>
              <div className={style.realizacjaCzesc}>
                <h3 className={style.h3}>Co zbudowaliśmy</h3>
                <p>{r.solution}</p>
              </div>
              <div className={style.realizacjaCzesc}>
                <h3 className={style.h3}>Efekt</h3>
                <p>{r.result}</p>
              </div>
              <div className={`${style.akcje} ${style.realizacjaCzesc}`}>
                {r.demo && (
                  <Przycisk href={r.demo.href} zewnetrzny>
                    {r.demo.label}
                  </Przycisk>
                )}
                <Link href={r.related.href} className={style.odnosnik}>
                  {r.related.label}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Wiersz tytul="Dema publiczne i NDA">
        <p>
          Część naszych projektów ma publiczne dema, więc nie musisz wierzyć nam na słowo:
          linkujemy wprost i możesz je przeklikać, jak asystenta na rozkładach jazdy,
          Superkadrową czy platformę ClawLabs. Udostępniamy też demo pięciu branżowych
          asystentów głosowych (transport, medycyna, nieruchomości, usługi i rezerwacje,
          administracja):{' '}
          <a
            href="https://asystenci-glosowi.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className={style.odnosnik}
          >
            porozmawiaj z nimi na żywo
          </a>
          .
        </p>
        <p>
          Demo to nie to samo co wdrożenie i mieszanie tych dwóch rzeczy jest w tej branży
          plagą. Nasze dema pokazują technologię na wąskim, wybranym przez nas zakresie:
          czyste dane, jeden temat, żadnych integracji z systemami, których nie kontrolujemy.
          W prawdziwym wdrożeniu dochodzi cała reszta, czyli bałagan w bazie wiedzy, stare
          systemy bez API, wyjątki, o których nikt nie pamiętał, i pytania klientów, na które
          nie da się odpowiedzieć jednym zdaniem. Dlatego demo robi się w kilka dni, a wdrożenie
          w kilka tygodni.
        </p>
        <p>
          Pozostałe wdrożenia realizujemy pod NDA. Wtedy opisujemy branżę, zakres prac i użyte
          technologie, bez nazwy firmy. Nie publikujemy zmyślonych statystyk. Jeśli nie potrafimy
          czegoś rzetelnie policzyć, opisujemy efekt słowami, tak jak wygląda w praktyce. Wolimy
          to od tabelki z liczbą 47%, której nikt nie umie wyjaśnić. Szczegóły konkretnych
          wdrożeń omawiamy na bezpłatnej rozmowie.
        </p>
      </Wiersz>

      <ZobaczTakze linki={RELATED_LINKS} />

      <PasKontaktu
        tytul="Masz podobny problem w swojej firmie?"
        opis="Opowiedz nam, co zabiera Twojemu zespołowi najwięcej czasu. Pierwsza konsultacja jest bezpłatna, a wdrożenia zaczynają się od 5 000 zł netto. Jeśli po rozmowie uznamy, że u Ciebie to się nie zwróci, powiemy to wprost i nie wystawimy za to faktury."
      >
        <Przycisk href="/#kontakt" wariant="ciemny">Porozmawiajmy o Twojej firmie</Przycisk>
      </PasKontaktu>
    </Podstrona>
  );
}
