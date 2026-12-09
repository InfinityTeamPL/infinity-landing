# Najczęstsze zapytania o AI w Polsce (Semrush, baza PL, grudzień 2026)

Źródło: Semrush, raporty `phrase_questions`, `phrase_fullsearch` i `phrase_these` dla bazy `pl`, czyli średni wolumen miesięczny. Dla porównania dodałem dane z własnego Search Console (sekcja 10 planu). Ahrefs Keywords Explorer odrzuca zapytania na obecnym planie. Semrush nie ma danych dla frazy „ai dla firm” ani dla większości długich fraz biznesowych („wdrożenie ai”, „chatbot dla firmy”, „agent głosowy”, „infolinia ai”). W jego bazie mają wolumen poniżej progu.

## 1. Pytania ogólne (edukacyjne, góra lejka)

| Zapytanie | Wolumen/mies. | KD | Komentarz |
|---|---|---|---|
| co to jest ai / co to ai / co oznacza ai (łącznie z wariantami) | ~5 000 | 10–58 | KD 10 dla „co to jest ai”: realnie do zdobycia |
| co to jest sztuczna inteligencja | 1 900 | 37 | |
| jak przerobić zdjęcie w ai | 1 600 | 23–28 | konsumenckie, poza grupą docelową |
| jak działa sztuczna inteligencja / jak działa ai | 720 + 590 | 21–27 | |
| jak wyłączyć ai w google | 720 | 20 | ciekawostka: ludzie chcą wyłączyć AI Overviews |
| jak stworzyć agenta ai | 590 | 23 | **pasuje do nas**, intencja „jak zrobić” |
| czy ai zastąpi programistów | 170 | 13 | |
| czy sztuczna inteligencja jest niebezpieczna | 170 | 25 | CPC 4 zł, co oznacza wartość komercyjną |
| do czego służy / co potrafi sztuczna inteligencja | 140 + 90 | 6–16 | |
| co to jest chatbot (+ warianty „chatbot co to”) | ~2 200 | 26–31 | |
| chatbot przykłady | 260 | 28 | |
| chatbot po polsku | 390 | 42 | |

## 2. Frazy produktowe i technologiczne

| Fraza | Wolumen/mies. | KD | Dla nas |
|---|---|---|---|
| gemini / copilot / claude | 2,7 mln / 301 tys. / 246 tys. | 36–48 | marki, nie do zdobycia; tylko jako kontekst w artykułach porównawczych |
| ksef | 60 500 | 53 | **InvoPay**: ogromny ruch i realny produkt |
| n8n | 27 100 | 20 | poradniki i porównania (aisoftware ma gotowy tekst Make/Zapier/n8n) |
| bielik | 22 200 | 31 | polski model; artykuł „Bielik w firmie: kiedy ma sens” |
| chatbot | 9 900 | 43 | |
| mcp | 8 100 | 30 | mamy MCP w stacku; słownik + artykuł |
| agent ai / ai agent | 6 600 | **97** | prawie niemożliwe na samą frazę, trzeba celować w długi ogon |
| rag | 6 600 | 23 | słownik + „RAG po polsku” (Superkadrowa jako przykład) |
| asystent ai | 2 900 | 34 | |
| automatyzacja sprzedaży | 2 400 | 19 | CPC 2,49 zł |
| automatyzacja / automatyzacja biznesu | 1 900 / 1 600 | 8–9 | **niska trudność, wysoki CPC** |
| voicebot | 720 | 24 | CPC 1,95 zł, najwyższy z fraz AI |
| automatyzacja procesów biznesowych | 720 | 16 | CPC 2,05 zł |
| pllum | 720 | 32 | |
| asystent głosowy | 480 | 32 | |
| automatyzacja procesów | 480 | 18 | |
| agentic ai | 260 | 83 | |
| sztuczna inteligencja w biznesie | 170 | 20 | |
| automatyzacja obsługi klienta / procesów w firmie / hr | 110 / 140 / 70 | 11–23 | CPC 2,3–4,5 zł |

## 3. Co z tego wynika dla infinityteam.io

1. **Słowo „automatyzacja” jest dużo łatwiejsze niż „AI”.** „Automatyzacja biznesu”, „automatyzacja procesów biznesowych” i „automatyzacja sprzedaży” mają KD poniżej 20, CPC powyżej 2 zł i łącznie ok. 5 tys. wyszukań. „Agent AI” ma KD 97. Strony usług powinny prowadzić tytułem „automatyzacja X”, a dopiero w opisie mówić o „agentach AI”.
2. **KSeF (60 tys.) to najmocniejsza fraza, którą można powiązać z produktem.** Strona projektu InvoPay z sekcją „KSeF 2.0 a płatności” i poradnik „jak płacić faktury z KSeF” mogą przyciągnąć ruch, którego żaden konkurent z branży AI nie ma.
3. **Słownik pokrywa się z wolumenem.** Hasła RAG (6,6 tys.), MCP (8,1 tys.), Bielik (22 tys.), n8n (27 tys.), voicebot i chatbot mają niską lub średnią trudność. Każde hasło powinno być pełną stroną z przykładem z naszego projektu, a nie definicją w dwóch zdaniach (patrz ryzyko „scaled content” w sekcji 6 planu).
4. **Pytania o cenę są w GSC, a nie w Semrush.** Semrush nie widzi „ile kosztuje voicebot”, a GSC pokazuje 97 wyświetleń. Zapytania z długiego ogona i z trybu AI w Google są za małe dla narzędzi, ale realne. Nasze własne dane z GSC są tu lepszym źródłem niż Semrush.
5. **„Jak stworzyć agenta ai” (590, KD 23)** to dobra fraza na poradnik techniczny z naszym stackiem (Vercel AI SDK, MCP, Claude/GPT). Pokazuje kompetencję i łapie ludzi, którzy potem wolą zlecić to komuś.
6. **Ogólne „co to jest AI”** ma duży ruch, ale prawie zerową wartość sprzedażową. Robić tylko jako jeden porządny tekst w `/wiedza`, nie jako serię.

## 4. Proponowane nowe strony i teksty (kolejność według wartości)

| # | Strona | Frazy | Uzasadnienie |
|---|---|---|---|
| 1 | Ile kosztuje i ile trwa wdrożenie agenta AI / voicebota | ile kosztuje voicebot, ile kosztuje wdrożenie ai, ile czasu trwa wdrożenie agenta ai | GSC: 300+ wyświetleń, pozycje 1–28, 0 kliknięć |
| 2 | Automatyzacja procesów biznesowych z AI (usługa) | automatyzacja biznesu, procesów biznesowych, procesów w firmie, obsługi klienta | KD 8–23, CPC 2–3 zł |
| 3 | InvoPay: KSeF 2.0 i płatności (projekt + poradnik) | ksef + długi ogon | 60 tys./mies., realny produkt |
| 4 | Voicebot: co to jest, jak działa, ile kosztuje | voicebot, co to jest voicebot, asystent głosowy | 720 + 480, GSC pokazuje popyt |
| 5 | Jak stworzyć agenta AI (poradnik techniczny) | jak stworzyć agenta ai, agent ai | 590, KD 23 |
| 6 | Słownik: RAG, MCP, Bielik/PLLuM, n8n | hasła z tabeli 2 | po jednym przykładzie z naszego projektu w każdym haśle |
| 7 | Automatyzacja sprzedaży z AI | automatyzacja sprzedaży | 2 400, KD 19, CPC 2,49 zł |
