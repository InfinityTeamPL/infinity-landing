# Plan przeredagowania infinityteam.io (grudzień 2026)

Stan na 9.12.2026. Podstawa planu:
- przegląd całej strony aisoftware.business (127 podstron, 7 projektów),
- inwentaryzacja GitHuba: 118 repozytoriów na koncie Story91 i w 5 organizacjach,
- badanie aktualizacji Google 2025–2026 i 12 stron firm wdrażających AI,
- audyt techniczny SEO kodu tej strony.

Surowe raporty leżą w folderze notatek sesji: `aisoftware-business-tresc.md`, `github-projekty-i-stack.md`, `badanie-seo-i-konkurencja.md`.

---

## 1. Co jest dziś nie tak

1. **Treść ma pół roku i kręci się wokół OpenClaw.** Na stronie głównej są sekcje „OpenClaw, ElevenLabs i 23+ kanałów” oraz „Stoimy na cudzej robocie”, a osobna strona `/openclaw` ma priorytet 0.8 w sitemapie. Czytelnik wnioskuje z tego, że firma jest integratorem jednego frameworka. GitHub pokazuje co innego:
   - modele: Claude, GPT z OpenAI Realtime, Gemini, DeepSeek, Llama i MiniMax, przez OpenRouter albo Vercel AI Gateway,
   - narzędzia agentowe: Vercel AI SDK, MCP, OpenClaw i ZeroClaw,
   - głos: ElevenLabs, Twilio i WebRTC,
   - aplikacje: Next.js z Postgresem (Neon, Supabase, pgvector), na Vercelu i Hetznerze,
   - integracje: KSeF, Stripe (z BLIK i P24) i PayPal.
2. **Najmocniejszy dowód stoi na innej domenie.** Siedem działających produktów i wdrożeń jest opisanych na aisoftware.business, a tutaj są tylko 4 karty i dwa dema.
3. **Dwie firmy, a historia niespójna.** Infinity Tech Group sp. z o.o. ma 5 osób. AI Software to jednoosobowa działalność Cezarego Gąsiora. Strony nie mówią, jak te dwie firmy się do siebie mają. aisoftware.business raz pisze „jedna osoba”, raz „u nas”, a kontaktowy e-mail jest w domenie infinityteam.io.
4. **SEO technicznie jest zdrowe.** Canonicale, robots, sitemap, JSON-LD i treść w HTML-u są w porządku. Brakuje jednak tego, co Google w 2026 nagradza najbardziej:
   - autorów (Person) przy artykułach,
   - case studies z liczbami i opisem metody,
   - stron o ludziach z firmy.
5. **Ryzyka według zasad Google 2026:**
   - `/swiat-ai` to automatycznie tłumaczony feed wiadomości, czyli w praktyce treść masowa (scaled content abuse).
   - 10 stron branżowych (`/branze/...`) jest pisanych z jednego wzoru. Bez unikalnych danych wyglądają jak doorway pages.
   - FAQ rich results zniknęły z wyników 7.05.2026. FAQ zostaje dla ludzi, ale nie daje już miejsca w Google.

---

## 2. Decyzja, którą trzeba podjąć najpierw: jedna strona czy dwie

| Opcja | Co to znaczy | Plusy | Minusy |
|---|---|---|---|
| **A. Konsolidacja (moja rekomendacja)** | Projekty, usługi i wiedza przechodzą na infinityteam.io. aisoftware.business zostaje krótką wizytówką Cezarego (o mnie, linki, kontakt), a stare adresy dostają 301 na nowe odpowiedniki. | Jedna mocna domena, wszystkie linki i sygnały w jednym miejscu, brak walki dwóch stron o te same frazy. | Trzeba zrobić mapę przekierowań dla około 89 adresów z sitemapy. |
| B. Dwie strony z podziałem ról | infinityteam.io jako firma i zespół, aisoftware.business jako osobiste portfolio inżyniera. Treści nie mogą się powtarzać. | Zachowuje osobistą markę i ruch, który już jest. | Podwójna praca nad treścią. Przy skopiowaniu tekstów Google wybierze jedną wersję, niekoniecznie tę, którą chcemy. |

**Nie kopiować tekstów 1:1 bez przekierowań.** Dwie domeny z tą samą treścią to dla Google duplikat: indeksuje jedną wersję, a drugą pomija.

---

## 3. Nowe pozycjonowanie i ton

**Jedno zdanie o firmie (propozycja):**
> Budujemy agentów AI, voiceboty i automatyzacje dla polskich firm. Dobieramy model i framework do zadania, wdrażamy na Waszych systemach i zostajemy przy utrzymaniu.

**Zasady tonu.** Wzięte z badania 12 firm. Generyczne hasła („we deliver AI”, „0 halucynacji”) obniżają wiarygodność, a te elementy ją budują:
- **Konkret zamiast przymiotników.** Co agent robi, dla kogo i w jakim kanale, np. „Odbiera telefon w przychodni i zapisuje na wizytę”.
- **Stack nazwany i uzasadniony.** Nie samo „jesteśmy framework-agnostic”, tylko na przykład:
  - „Claude, GPT, Gemini lub model open source, zależnie od kosztu i danych”,
  - „ElevenLabs do polskiego głosu, bo brzmi najnaturalniej”,
  - „Vercel AI SDK i MCP do narzędzi agenta”.
  - OpenClaw zostaje na liście jako jedno z narzędzi, a nie oś strony.
- **Dowód.** Każdy projekt ma liczbę i opis, skąd się wzięła (np. „40 aktów prawnych, ponad 900 dokumentów”, „90 s do pierwszej analizy pola”).
- **Szczerość.** Sekcja „Kiedy mówimy, żeby tego nie robić” zostaje, bo w badaniu tylko nieliczne firmy to robią i właśnie to wyróżnia.
- **Bezpieczeństwo operacyjnie, nie jako hasło.** Hosting w UE, retencja nagrań, umowa powierzenia (DPA) i pseudonimizacja (jak w Superkadrowej) zamiast samego „zgodne z RODO”.
- **AI Act jako standard.** Art. 50 obowiązuje od 2.08.2026. Komunikat w stylu „Agent przedstawia się jako AI na początku rozmowy. To jest w standardzie, nie za dopłatą.”
- **Ceny w spójnych widełkach.** Jedna tabela, a nie inne widełki na każdej stronie, jak dziś na aisoftware.business.

**Do usunięcia albo przepisania na infinityteam.io:**
- Sekcja „Stoimy na cudzej robocie i mówimy o tym wprost” plus liczniki GitHuba OpenClaw (380k gwiazdek): zastąpić sekcją „Na czym budujemy”.
- Sekcja „OpenClaw, ElevenLabs i 23+ kanałów”: przerobić na ogólny stack (tabela jak dziś, ale z modelami, frameworkami, głosem i integracjami).
- Strona `/openclaw`: zostawić jako artykuł o jednym z narzędzi, obniżyć priorytet w sitemapie i podlinkować z nowej strony stacku.
- Karuzela cytatów (Altman, Steinberger): nic nie mówi o nas. Zastąpić cytatami klientów, kiedy będą zgody.

---

## 4. Co przenieść z aisoftware.business

### 4.1 Projekty (7 podstron + reel w hero)

Reel z hero jest już przeniesiony: prawdziwe sceny z aisoftware-landing, lokalnie, czeka na PR. Każdy projekt dostaje stronę `/realizacje/<slug>` o tym samym szkielecie: problem → co zbudowaliśmy → jak działa → stack → liczby → ograniczenia → link do produktu lub demo.

| Projekt | Status | Najmocniejsze fakty (ze strony) | Do ustalenia przed publikacją |
|---|---|---|---|
| Superkadrowa / Janina | w produkcji 2026 | Hybrydowy RAG (wektory + BM25), 40 aktów prawnych, ponad 900 dokumentów, orzecznictwo SN, numer artykułu przy każdej odpowiedzi, pseudonimizacja danych osobowych | Strona projektu mówi „czat i głos na superkadrowa.pl”, strony usług mówią „WhatsApp i KSeF”. Która wersja jest prawdziwa? |
| ClawLabs | w produkcji 2026 | Osobny serwer na agenta, ponad 35 modeli z failoverem, BYOK, 13 kanałów, aplikacje Windows i Android, od 59 zł/mies. | Aktualna cena i kanały (dziś „13” obok listy 4) |
| AgriClaw | beta 2026 | Satelita 10 m/px co 2–3 dni, radar przez chmury, 6 warstw danych, 20–500 ha, 90 s do pierwszej analizy, beta dla 100 gospodarstw | Nazwa: AgriClaw czy AgroAgent; domena agripol.xyz |
| InvoPay | produkt | KSeF 2.0 → paczki przelewów (faktury, wypłaty, podatki), blokada przy zmianie rachunku dostawcy | Liczba firm lub faktur, jeśli można podać |
| Zleć Mi To | w produkcji 2026 | Ada zbiera 5 informacji (co, gdzie, kiedy, budżet, kontakt), także głosem, bez konta i opłat | Liczba zleceń lub partnerów |
| PGZK-Jasiel | wdrożenie + demo | Raporty kursów z XLS, wykrywanie anomalii paliwa (382 l przy baku 300 l), mapa GPS | **Zgoda klienta na nazwę.** Raport z GitHuba radzi opisywać przewoźników ogólnie. |
| Asystenci głosowi | demo na żywo | 5 person (Tomek, Ewa, Zofia, Ola, Kuba) na ElevenLabs, rozmowa w przeglądarce | Połączyć z demo PKS Gryfice, które już jest na stronie |

**Z GitHuba (do decyzji, czy pokazywać):**
- Rondo: aplikacja do opieki nad seniorami z głosem OpenAI Realtime,
- OpenTeleport: publiczne CLI,
- Recall,
- protokół 0x01,
- projekty hackathonowe: Stall, LaunCheck, Delivered i Cashboard. Te pasują raczej do sekcji „Eksperymenty”.

**Nie publikować:**
- nazw klientów z prywatnych repozytoriów (dwóch przewoźników),
- szczegółów Owner Cockpit (pilot KSeF): umowy i dane klienta są w README,
- landingu prywatnej osoby.

**Do sprawdzenia przy okazji:** publiczne README AgriClaw pokazuje login i hasło demo. Opisane jest jako lokalne konto testowe, ale warto potwierdzić, że nie działa na produkcji.

### 4.2 Treści i ciekawostki

- **Proces 4 kroków:** rozmowa 60 min → prototyp w 2 tygodnie na prawdziwych danych → uruchomienie z monitoringiem i kontrolą kosztów → opieka. Jest konkretniejszy niż obecne 5 kroków, więc warto je połączyć.
- **Ludzie (E-E-A-T):**
  - 15 certyfikatów Anthropic (Claude API, MCP, subagenci, agent skills),
  - DevRel Ambassador Base od 2023,
  - zespół Infinity Tech Group.
  - Pod to powstają strony `/zespol/<osoba>` ze schematem Person i ProfilePage.
- **Słownik:** aisoftware ma 38 haseł z noindex, my mamy własny `/slownik`. Połączyć w jeden i zdecydować, które hasła są dość rozbudowane do indeksu.
- **Blog:** 42 wpisy z lipca–września 2026. Przenieść tylko te, które nie dublują naszych 14. Kandydaci:
  - porównanie Make / Zapier / n8n z przykładem salonu (600 klientek, 250 zł vs 45 zł),
  - pgvector vs bazy wektorowe,
  - halucynacje, prompt injection,
  - Whisper i polska mowa.
- **Prompty** (10 kategorii) i **nauka AI** (8 tekstów): dobre jako magnes na ruch. Rozważyć jako sekcję `/wiedza`.
- **Strony lokalne:** Zamość, Lublin i lubelskie mają uczciwy ton („Nie mam biura w Lublinie i nie będę udawać”). Przenieść z adresem firmy w Zamościu (Rynek Solny 1).
- **Poprawić przy przenoszeniu:**
  - sztywno wpisane „2026” i „ceny na wrzesień 2026”,
  - „AgroAgent” zamiast AgriClaw,
  - rozjazd opisów Janiny.

---

## 5. Nowa architektura strony

```
/                      strona główna (styl G, reel projektów w hero)
/realizacje            7 projektów + eksperymenty         ← zamiast /case-studies (301)
/realizacje/<slug>     strona projektu (CreativeWork + autor)
/uslugi                hub: agenci AI · voiceboty · automatyzacja procesów · integracje GenAI · systemy wieloagentowe
/uslugi/<usługa>       5 stron (dziś są 5, do przepisania; dochodzą GenAI i wieloagentowe)
/branze                hub: zostawić tylko branże z realnym projektem lub unikalną treścią
/technologie           NOWA: na czym budujemy i dlaczego (modele, frameworki, głos, dane, hosting, integracje)
/bezpieczenstwo        NOWA: RODO w praktyce, hosting UE, retencja, DPA, AI Act art. 50
/zespol, /zespol/<os>  NOWE: ludzie, certyfikaty, Person + ProfilePage
/cennik, /kalkulator   bez zmian w adresach; spójne widełki
/wiedza                hub: blog, słownik, prompty, nauka AI
/zamosc, /lublin       strony lokalne (z aisoftware)
/swiat-ai              noindex albo redakcja z komentarzem (patrz SEO)
```

---

## 6. SEO: co zrobić (według stanu Google na grudzień 2026)

**Priorytet 1, ryzyka:**
1. `/swiat-ai`: automatyczne tłumaczenie newsów wpada w politykę scaled content abuse. Dwie opcje: `noindex, follow`, albo każda wiadomość z 2–3 zdaniami naszego komentarza („co to znaczy dla polskiej firmy”) i autorem.
2. `/branze/*` (10 stron z jednego wzoru): zostawić te, gdzie mamy projekt albo demo (transport, przychodnie, kancelarie, rekrutacja i HR, nieruchomości). Resztę połączyć w hub albo dopisać unikalną treść: realny scenariusz, integracje typowe dla branży, koszty. aisoftware.business przeszedł to samo w commicie „Prune thin pages Google refused to index”.
3. Przy konsolidacji (opcja A): mapa 301 z aisoftware.business, zgłoszenie zmiany w GSC i IndexNow.

**Priorytet 2, sygnały jakości (E-E-A-T):**
4. Autor przy każdym artykule (Person z `sameAs`: LinkedIn, GitHub) i strony zespołu.
5. Case studies z liczbami i metodą pomiaru (punkt 4.1).
6. Google Business Profile dla Rynku Solnego 1 i prośba o opinie z treścią po każdym wdrożeniu.
7. Dane strukturalne:
   - Organization lub LocalBusiness (już są),
   - Service na stronach usług,
   - Article z autorem,
   - BreadcrumbList,
   - VideoObject przy filmach z reela.
   - FAQPage można zostawić, ale nie liczyć na wyniki rozszerzone.

**Priorytet 3, porządki:**
8. Sitemap: `lastModified` strony głównej wciąż ma datę 25.07.2026, a strona zmieniła się 9.12. Zaktualizować przy każdym wdrożeniu treści.
9. Core Web Vitals: reel w hero dorzucił obrazy i filmy. Ładują się leniwie, ale po wdrożeniu trzeba sprawdzić LCP i INP w PageSpeed (progi: 2,5 s, 200 ms, CLS 0,1).
10. llms.txt zostaje, bo jest tani, ale badanie pokazuje, że 97% takich plików nie dostaje zapytań. Nie inwestować w niego czasu.

**Pomysł z Twittera w polskiej wersji.** W Search Console: Skuteczność → Dodaj filtr → Zapytanie → Niestandardowe (regex), posortować po wyświetleniach:
```
^(jak|co|czy|ile|dlaczego|kiedy|gdzie|który|która|które|jaki|jaka|jakie|kto|czym|po co|na czym)\b
```
Nie mam dostępu do danych GSC z tej sesji (Ahrefs odrzuca zapytanie na obecnym planie). Wystarczy wyeksportować ten widok do CSV, a ułożę z niego listę: poprawić istniejącą stronę / zmienić tytuł / napisać nową.

---

## 7. Kolory: werdykt

- **Zostawić pomarańcz z czernią.** Odróżnia nas od granatowo-fioletowego standardu firm AI. Pasuje też do tonu „warsztatu”, który budujemy treścią: konkretnie, szczerze, z liczbami.
- **Ryzyko:** kancelarie i przychodnie mogą odebrać pełny jaskrawy plakat jako agencję reklamową. Korekta: przyciemnić gradient hero do przypalonego pomarańczu (#C2410C → #F37E1C) i zostawić jaskrawy pomarańcz tylko na akcentach. Przy przeredagowaniu warto przygotować obie wersje i porównać je na żywo.
- **Podstrony** (usługi, blog, cennik) mają nadal starą paletę granatową z przełącznikiem jasny/ciemny. Docelowo przenieść na nią tę samą paletę i typografię co strona główna, inaczej strona wygląda jak dwie różne firmy.

---

## 8. Kolejność prac

| Etap | Zakres | Efekt |
|---|---|---|
| 0 (gotowe lokalnie) | Reel projektów w hero, baner cookies w palecie | PR do akceptacji |
| 1 | Decyzja A/B, mapa treści, odpowiedzi na pytania z tabeli 4.1 | Lista stron do zbudowania |
| 2 | `/realizacje` + 7 stron projektów, `/technologie`, `/zespol` | Najmocniejszy dowód na naszej domenie |
| 3 | Przepisanie strony głównej i usług: stack, AI Act, spójne ceny, usunięcie sekcji o OpenClaw | Aktualne pozycjonowanie |
| 4 | SEO: `/swiat-ai`, przycięcie branż, autorzy, 301 z aisoftware, GBP | Mniej ryzyka, więcej sygnałów jakości |
| 5 | Migracja wybranych wpisów, słownika, promptów, stron lokalnych | Treści na ruch z długiego ogona |
| 6 | Paleta i typografia na podstronach | Jedna spójna marka |

Każdy etap kończy się osobnym PR-em z buildem i sprawdzeniem na komputerze i telefonie.

---

## 9. Pytania do Was (blokują etap 1)

1. Opcja A czy B dla aisoftware.business?
2. Czy możemy pokazać nazwę PGZK-Jasiel i PKS Gryfice jako klientów (zgoda), czy opisujemy ich ogólnie?
3. Superkadrowa: WhatsApp i KSeF czy czat i głos na stronie? Która wersja jest aktualna?
4. Kto z zespołu ma mieć stronę autora (imiona, role, LinkedIn)?
5. Czy pokazujemy projekty z hackathonów i z GitHuba (Rondo, OpenTeleport, Recall, 0x01)?
6. `/swiat-ai`: wyłączyć z indeksu czy pisać komentarze redakcyjne?

---

## 10. Pytania z Search Console (16 mies., odczyt 9.12.2026)

Filtr regex z sekcji 6 zwraca 40 zapytań, które razem mają 409 wyświetleń i 0 kliknięć. Średnia pozycja to 20,4.

| Zapytanie | Wyśw. | Poz. | Co z tym zrobić |
|---|---|---|---|
| ile kosztuje voicebot | 97 | 28,4 | Strona z odpowiedzią (widełki + co wpływa na cenę) w pierwszym akapicie `/cennik` lub `/uslugi/voiceboty` |
| ile kosztuje wdrożenie ai (w firmie) | 78 + 20 | 18,7–29,2 | j.w., osobna sekcja „Ile kosztuje wdrożenie AI” |
| ile kosztuje wdrożenie agenta ai w firmie | 24 | 5,8 | Blisko top 5: dopisać tytuł/H2 dokładnie pod frazę |
| kto zbuduje agenta głosowego zintegrowanego z systemami przychodni? | 24 | 6,4 | `/branze/voicebot-dla-przychodni`: dopisać integracje (rejestracja, kalendarz), case Ewa z asystentów głosowych |
| ile czasu trwa / zajmuje wdrożenie agenta ai | 15 + 7 + 4 | 1,0–2,6 | **Top 3, a 0 kliknięć**. Prawdopodobnie odpowiada AI Overview. Do sprawdzenia, co jest w snippecie, i dodanie konkretu („prototyp w 2 tygodnie”) |
| co to jest voicebot (i jak działa) | 17 + 10 + 3 | 17–65 | Hasło w słowniku + krótki artykuł |
| jak wdrożyć ai (w firmie) | 16 + 3 | 23–43 | Poradnik krok po kroku (proces z sekcji 4.2) |
| który głosowy agent ai jest najlepszy do obsługi klienta? | 14 | 8,9 | Porównanie z naszym doświadczeniem (ElevenLabs vs OpenAI Realtime) |
| jak działa asystent telefoniczny ai | 9 | 5,3 | Sekcja „jak to działa” z diagramem na stronie voicebotów |
| ile kosztuje agent ai / chatbot / automatyzacja ai | 8 + 8 + 4 + 2 | 25–38 | Te same widełki w jednej tabeli cennika |

**Wniosek.** Ludzie najczęściej pytają o cenę i o czas wdrożenia. To dokładnie to, co aisoftware.business opisuje, a my mamy rozrzucone. Spójna strona „Ile kosztuje i ile trwa wdrożenie agenta AI / voicebota” z konkretnymi widełkami jest najszybszą wygraną z całego planu. Część zapytań ma długą, konwersacyjną formę („kto zbuduje…?”, „który agent jest najlepszy…?”). Takie zapytania przychodzą z AI Mode, więc liczy się bezpośrednia odpowiedź w pierwszym zdaniu sekcji.
