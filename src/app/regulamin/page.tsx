import { Metadata } from 'next';
import Okruszki from '@/components/Okruszki';
import Link from 'next/link';
import { NaglowekStrony, Podstrona, style } from '@/components/wspolne';

export const metadata: Metadata = {
  title: 'Regulamin',
  description: 'Regulamin korzystania z serwisu Infinity Tech: warunki świadczenia usług drogą elektroniczną.',
  alternates: { canonical: '/regulamin' },
  openGraph: { type: 'website', url: '/regulamin', images: [{ url: '/og.png', width: 1200, height: 630 }] },
};

export default function TermsPage() {
  return (
    <>
      <Okruszki nazwa="Regulamin" sciezka="/regulamin" />
      <Podstrona tutaj="Regulamin">
        <NaglowekStrony tytul="Regulamin" nad="Ostatnia aktualizacja: 13 kwietnia 2026 r." />
        <div className={style.kolumnaProzy}>
          <article className={style.proza}>

            {/* 1 */}
            <section>
              <h2>1. Postanowienia ogólne</h2>
              <p>
                Niniejszy Regulamin określa zasady i warunki korzystania z serwisu internetowego
                dostępnego pod adresem{' '}
                <a href="https://www.infinityteam.io">infinityteam.io</a>{' '}
                (dalej: &bdquo;Serwis&rdquo;). Regulamin stanowi regulamin świadczenia usług drogą
                elektroniczną w rozumieniu art. 8 ustawy z dnia 18 lipca 2002 r. o świadczeniu
                usług drogą elektroniczną (Dz.U. 2002 nr 144, poz. 1204 ze zm.).
              </p>
              <div className={style.dokRamka}>
                <p className={style.dokTytul}>Usługodawca:</p>
                <p>Infinity Tech</p>
                <p>ul. Rynek Solny 1 lok. 6, 22-400 Zamość, woj. lubelskie, Polska</p>
                <p>KRS: <span>0001236454</span></p>
                <p>NIP: <span>9223090619</span></p>
                <p>REGON: <span>544554591</span></p>
                <p>E-mail: <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a></p>
              </div>
              <p>
                Korzystanie z Serwisu oznacza akceptację niniejszego Regulaminu. Jeśli nie zgadzasz się
                z jego postanowieniami, prosimy o zaprzestanie korzystania z Serwisu.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2>2. Definicje</h2>
              <div>
                <p><strong>Usługodawca</strong> — Infinity Tech, podmiot prowadzący Serwis, którego dane wskazano w pkt 1.</p>
                <p><strong>Użytkownik</strong> — każda osoba fizyczna, osoba prawna lub jednostka organizacyjna korzystająca z Serwisu.</p>
                <p><strong>Serwis</strong> — strona internetowa dostępna pod adresem infinityteam.io wraz ze wszystkimi podstronami i funkcjonalnościami.</p>
                <p><strong>Usługi</strong> — usługi świadczone drogą elektroniczną przez Usługodawcę za pośrednictwem Serwisu, opisane w pkt 3.</p>
                <p><strong>Chat AI</strong> — asystent oparty na sztucznej inteligencji, dostępny w oknie czatu w Serwisie, generujący odpowiedzi przy użyciu modeli językowych.</p>
                <p><strong>RODO</strong> — Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych.</p>
              </div>
            </section>

            {/* 3 */}
            <section>
              <h2>3. Rodzaje i zakres usług</h2>
              <p>
                Za pośrednictwem Serwisu Usługodawca świadczy nieodpłatnie następujące usługi drogą elektroniczną:
              </p>
              <div className={style.dokRamki}>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Treści informacyjne</p>
                  <p>Prezentacja informacji o usługach Infinity Tech, aktualności ze świata sztucznej inteligencji (sekcja &bdquo;Świat AI&rdquo;), interaktywny kalkulator ROI oraz materiały edukacyjne.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Formularz kontaktowy</p>
                  <p>Umożliwienie Użytkownikowi przesłania zapytania do zespołu Infinity Tech w celu uzyskania informacji o usługach lub podjęcia współpracy.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Newsletter i lista oczekujących</p>
                  <p>Wysyłanie informacji o nowościach, produktach i usługach Infinity Tech na wskazany przez Użytkownika adres e-mail.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Chat AI (Asystent)</p>
                  <p>Udzielanie automatycznych odpowiedzi na pytania Użytkownika dotyczące usług Infinity Tech, z wykorzystaniem modelu sztucznej inteligencji.</p>
                </div>
              </div>
            </section>

            {/* 4 */}
            <section>
              <h2>4. Warunki techniczne</h2>
              <p>
                Do prawidłowego korzystania z Serwisu niezbędne jest spełnienie następujących
                wymagań technicznych:
              </p>
              <ul>
                <li>urządzenie z dostępem do sieci Internet (komputer, tablet, smartfon);</li>
                <li>aktualna wersja przeglądarki internetowej (Chrome, Firefox, Safari, Edge) z włączoną obsługą JavaScript;</li>
                <li>aktywne połączenie internetowe.</li>
              </ul>
              <p>
                Korzystanie z Serwisu jest bezpłatne i nie wymaga rejestracji ani zakładania konta.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2>5. Zawarcie i rozwiązanie umowy o świadczenie usług</h2>
              <p>
                Umowa o świadczenie usług drogą elektroniczną zostaje zawarta z chwilą wejścia
                Użytkownika na stronę Serwisu (w przypadku usług informacyjnych) lub z chwilą
                wysłania formularza bądź zapisania się do newslettera (w przypadku pozostałych usług).
              </p>
              <p>
                Umowa zostaje rozwiązana z chwilą opuszczenia Serwisu przez Użytkownika (w przypadku
                usług informacyjnych) lub z chwilą zrealizowania usługi (np. wysłanie odpowiedzi
                na formularz kontaktowy). W przypadku newslettera umowa trwa do momentu rezygnacji
                z subskrypcji.
              </p>
              <p>
                Użytkownik może w każdej chwili zrezygnować z korzystania z usług Serwisu bez
                podawania przyczyn, zamykając stronę internetową lub kontaktując się z Usługodawcą
                w celu wypisania się z newslettera.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2>6. Prawa i obowiązki Użytkownika</h2>
              <p>
                Użytkownik zobowiązuje się do korzystania z Serwisu zgodnie z jego przeznaczeniem,
                obowiązującym prawem polskim i europejskim oraz postanowieniami niniejszego Regulaminu.
              </p>
              <p>
                W szczególności Użytkownik zobowiązany jest do niedostarczania treści o charakterze
                bezprawnym, w tym treści naruszających dobra osobiste osób trzecich, treści
                nawołujących do nienawiści, dyskryminacji lub przemocy, treści pornograficznych,
                oraz treści naruszających prawa autorskie lub inne prawa własności intelektualnej.
              </p>
              <p>
                Użytkownik nie może podejmować działań mających na celu zakłócenie prawidłowego
                funkcjonowania Serwisu, w tym prób nieautoryzowanego dostępu do systemów
                informatycznych Usługodawcy, przeprowadzania ataków typu DDoS, injectowania
                złośliwego kodu ani automatycznego pobierania treści Serwisu (scraping)
                w celach komercyjnych.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2>7. Formularz kontaktowy</h2>
              <p>
                Użytkownik może przesłać zapytanie poprzez formularz kontaktowy, podając swoje imię,
                adres e-mail, numer telefonu (opcjonalnie) oraz treść wiadomości. Wysłanie formularza
                oznacza zapoznanie się z niniejszym Regulaminem oraz{' '}
                <Link href="/polityka-prywatnosci">Polityką Prywatności</Link>.
              </p>
              <p>
                Usługodawca dołoży starań, aby odpowiedzieć na zapytanie w ciągu 3 dni roboczych
                od jego otrzymania. Dane z formularza są przetwarzane wyłącznie w celu obsługi
                zapytania i nie są zapisywane w bazie danych Serwisu.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2>8. Newsletter i lista oczekujących</h2>
              <p>
                Zapisanie się do newslettera lub na listę oczekujących wymaga podania adresu e-mail
                i jest całkowicie dobrowolne. Zapisanie się oznacza wyrażenie zgody na otrzymywanie
                informacji handlowych drogą elektroniczną w rozumieniu art. 10 ustawy z dnia
                18 lipca 2002 r. o świadczeniu usług drogą elektroniczną oraz art. 172 ustawy
                z dnia 16 lipca 2004 r. — Prawo telekomunikacyjne.
              </p>
              <p>
                Użytkownik może w każdej chwili cofnąć zgodę i zrezygnować z subskrypcji,
                kontaktując się pod adresem{' '}
                <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a>.
                Cofnięcie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego
                przed jej cofnięciem.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2>9. Chat AI (Asystent) — informacja o sztucznej inteligencji</h2>
              <div className={style.dokUwaga}>
                <p className={style.dokTytul}>Informacja wymagana przez Rozporządzenie UE w sprawie sztucznej inteligencji (AI Act), art. 50</p>
                <p>
                  Chat AI dostępny w Serwisie jest systemem sztucznej inteligencji. Rozmawiając z chatbotem,
                  Użytkownik wchodzi w interakcję z programem komputerowym opartym na modelu
                  językowym (LLM), a nie z człowiekiem.
                </p>
              </div>
              <p>
                Chat AI wykorzystuje model GPT-4o-mini dostarczany przez OpenAI, LLC. Odpowiedzi
                są generowane automatycznie na podstawie modelu językowego, który przewiduje
                prawdopodobne kontynuacje tekstu. Oznacza to, że odpowiedzi mogą zawierać
                nieścisłości, niepełne informacje lub błędy faktyczne.
              </p>
              <p>
                <strong>Odpowiedzi generowane przez Chat AI mają wyłącznie
                charakter informacyjny i nie stanowią porady prawnej, finansowej, technicznej ani
                żadnej innej profesjonalnej porady.</strong> Użytkownik nie powinien podejmować
                istotnych decyzji biznesowych wyłącznie na podstawie odpowiedzi uzyskanych od chatbota.
              </p>
              <p>
                Wiadomości wpisywane w oknie czatu są przesyłane do API OpenAI wyłącznie w celu
                wygenerowania odpowiedzi. Nie są przechowywane na serwerach Usługodawcy. Użytkownik
                nie powinien podawać w czacie danych osobowych, poufnych ani wrażliwych.
              </p>
              <p>
                Usługodawca nie ponosi odpowiedzialności za treść odpowiedzi generowanych przez
                sztuczną inteligencję, w tym za ewentualne straty lub szkody wynikające z polegania
                na tych odpowiedziach.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2>10. Własność intelektualna</h2>
              <p>
                Wszelkie treści zamieszczone w Serwisie — w tym teksty, grafiki, logotypy, zdjęcia,
                układ strony, elementy interaktywne i kod źródłowy — stanowią własność Usługodawcy
                lub podmiotów, z którymi Usługodawca zawarł stosowne umowy licencyjne, i są
                chronione przepisami ustawy z dnia 4 lutego 1994 r. o prawie autorskim i prawach
                pokrewnych oraz innymi przepisami prawa własności intelektualnej.
              </p>
              <p>
                Korzystanie z treści Serwisu wykraczające poza użytek osobisty wymaga uprzedniej
                pisemnej zgody Usługodawcy. Nazwa &bdquo;Infinity Tech&rdquo;, logo oraz inne
                oznaczenia używane w Serwisie stanowią znaki towarowe Usługodawcy.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2>11. Odpowiedzialność Usługodawcy</h2>
              <p>
                Usługodawca dokłada wszelkich starań, aby Serwis działał prawidłowo, nieprzerwanie
                i bezpiecznie. Ze względu na charakter świadczenia usług drogą elektroniczną
                Usługodawca nie gwarantuje jednak nieprzerwanej dostępności Serwisu.
              </p>
              <p>Usługodawca nie ponosi odpowiedzialności za:</p>
              <ul>
                <li>czasową niedostępność Serwisu wynikającą z przyczyn technicznych, takich jak konserwacja, aktualizacje lub awarie;</li>
                <li>treści generowane przez Chat AI (sztuczną inteligencję) — w szczególności za ewentualne nieścisłości, błędy faktyczne lub niekompletność odpowiedzi;</li>
                <li>szkody wynikające z korzystania z Serwisu niezgodnie z Regulaminem lub obowiązującym prawem;</li>
                <li>działania osób trzecich, w tym dostawców usług zewnętrznych;</li>
                <li>przerwy w działaniu Serwisu spowodowane siłą wyższą.</li>
              </ul>
              <p>
                Informacje prezentowane w Serwisie — w tym szacunki z kalkulatora ROI, dane
                statystyczne, opisy usług i przykładowe wyniki — mają charakter poglądowy
                i informacyjny. Nie stanowią oferty w rozumieniu art. 66 Kodeksu cywilnego
                ani przyrzeczenia określonych rezultatów.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2>12. Ochrona danych osobowych</h2>
              <p>
                Zasady przetwarzania danych osobowych Użytkowników opisane są szczegółowo
                w{' '}<Link href="/polityka-prywatnosci">Polityce Prywatności</Link>,
                stanowiącej integralną część niniejszego Regulaminu. Korzystając z Serwisu,
                Użytkownik potwierdza zapoznanie się z Polityką Prywatności.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2>13. Reklamacje</h2>
              <p>
                Reklamacje dotyczące funkcjonowania Serwisu lub świadczonych usług można zgłaszać
                na adres e-mail:{' '}
                <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a>.
              </p>
              <p>
                Reklamacja powinna zawierać opis problemu, okoliczności jego wystąpienia
                oraz dane kontaktowe umożliwiające udzielenie odpowiedzi (imię oraz adres e-mail).
              </p>
              <p>
                Usługodawca rozpatrzy reklamację w terminie 14 dni od jej otrzymania i poinformuje
                Użytkownika o wyniku drogą elektroniczną na wskazany adres e-mail. W szczególnie
                złożonych przypadkach termin może zostać wydłużony do 30 dni, o czym Użytkownik
                zostanie poinformowany.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2>14. Prawo odstąpienia od umowy</h2>
              <p>
                Użytkownikowi będącemu konsumentem w rozumieniu art. 22<sup>1</sup> Kodeksu cywilnego
                przysługuje prawo odstąpienia od umowy zawartej na odległość w terminie 14 dni
                od dnia zawarcia umowy, bez podawania przyczyny i bez ponoszenia kosztów.
              </p>
              <p>
                Ze względu na charakter usług świadczonych w Serwisie (usługi bezpłatne, realizowane
                natychmiastowo), prawo odstąpienia nie przysługuje w odniesieniu do usług w pełni
                wykonanych przed upływem terminu odstąpienia (np. odpowiedź na formularz kontaktowy,
                wygenerowanie odpowiedzi przez Chat AI), na co Użytkownik wyraża zgodę, korzystając
                z tych usług.
              </p>
              <p>
                W przypadku newslettera Użytkownik może zrezygnować z subskrypcji w dowolnym
                momencie, co jest równoważne z odstąpieniem od umowy o świadczenie tej usługi.
              </p>
            </section>

            {/* 15 */}
            <section>
              <h2>15. Pozasądowe rozwiązywanie sporów</h2>
              <p>
                Użytkownik będący konsumentem ma możliwość skorzystania z pozasądowych sposobów
                rozpatrywania reklamacji i dochodzenia roszczeń. W szczególności Użytkownik może
                zwrócić się o mediację do właściwego wojewódzkiego inspektoratu Inspekcji Handlowej
                lub skorzystać z pomocy powiatowego (miejskiego) rzecznika konsumentów.
              </p>
              <p>
                Szczegółowe informacje o pozasądowych sposobach rozwiązywania sporów dostępne są
                na stronie Urzędu Ochrony Konkurencji i Konsumentów:{' '}
                <a href="https://www.uokik.gov.pl" target="_blank" rel="noopener noreferrer">uokik.gov.pl</a>.
                Użytkownik może również skorzystać z platformy ODR (Online Dispute Resolution)
                Komisji Europejskiej dostępnej pod adresem:{' '}
                <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">ec.europa.eu/consumers/odr</a>.
              </p>
            </section>

            {/* 16 */}
            <section>
              <h2>16. Zmiany Regulaminu</h2>
              <p>
                Usługodawca zastrzega sobie prawo do zmiany niniejszego Regulaminu w przypadku
                zmian w przepisach prawa, wprowadzenia nowych usług lub zmiany warunków technicznych
                świadczenia usług.
              </p>
              <p>
                O istotnych zmianach Usługodawca poinformuje poprzez zamieszczenie zaktualizowanej
                wersji Regulaminu w Serwisie wraz z nową datą aktualizacji. Kontynuowanie korzystania
                z Serwisu po wejściu w życie zmian oznacza akceptację nowego brzmienia Regulaminu.
                Zmiany Regulaminu nie naruszają praw nabytych przez Użytkowników przed datą ich
                wejścia w życie.
              </p>
            </section>

            {/* 17 */}
            <section>
              <h2>17. Postanowienia końcowe</h2>
              <p>
                Regulamin wchodzi w życie z dniem opublikowania w Serwisie. W sprawach
                nieuregulowanych niniejszym Regulaminem zastosowanie mają przepisy prawa polskiego,
                w szczególności Kodeksu cywilnego, ustawy z dnia 18 lipca 2002 r. o świadczeniu
                usług drogą elektroniczną, ustawy z dnia 30 maja 2014 r. o prawach konsumenta,
                Rozporządzenia RODO oraz Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2024/1689
                w sprawie sztucznej inteligencji (AI Act).
              </p>
              <p>
                Jeżeli jakiekolwiek postanowienie niniejszego Regulaminu okaże się nieważne
                lub nieskuteczne, nie wpływa to na ważność i skuteczność pozostałych postanowień.
              </p>
              <p>
                Prawem właściwym dla rozstrzygania sporów wynikających z niniejszego Regulaminu
                jest prawo polskie. Sądem właściwym jest sąd powszechny właściwy dla siedziby
                Usługodawcy, z zastrzeżeniem bezwzględnie obowiązujących przepisów dotyczących
                właściwości sądu dla konsumentów.
              </p>
            </section>

            {/* 18 */}
            <section>
              <h2>18. Kontakt</h2>
              <p>
                W razie pytań dotyczących niniejszego Regulaminu lub świadczonych usług prosimy
                o kontakt:
              </p>
              <div className={style.dokRamka}>
                <p>E-mail: <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a></p>
                <p>Adres: ul. Rynek Solny 1 lok. 6, 22-400 Zamość, woj. lubelskie, Polska</p>
              </div>
            </section>

          </article>
        </div>
      </Podstrona>
    </>
  );
}
