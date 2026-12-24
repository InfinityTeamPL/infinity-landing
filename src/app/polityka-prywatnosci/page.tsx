import { Metadata } from 'next';
import Okruszki from '@/components/Okruszki';
import { NaglowekStrony, Podstrona, style } from '@/components/wspolne';

// Tło: siatka CSS jak w reszcie serwisu (zamiast shadera WebGL — patrz /regulamin)

export const metadata: Metadata = {
  title: 'Polityka Prywatności',
  description: 'Polityka prywatności serwisu Infinity Tech: informacje o przetwarzaniu danych osobowych zgodnie z RODO.',
  alternates: { canonical: '/polityka-prywatnosci' },
  openGraph: { type: 'website', url: '/polityka-prywatnosci', images: [{ url: '/og.png', width: 1200, height: 630 }] },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Okruszki nazwa="Polityka prywatności" sciezka="/polityka-prywatnosci" />
      <Podstrona tutaj="Polityka Prywatności">
        <NaglowekStrony tytul="Polityka Prywatności" nad="Ostatnia aktualizacja: 24 grudnia 2026 r." />
        <div className={style.kolumnaProzy}>
          <article className={style.proza}>

            {/* 1 */}
            <section>
              <h2>1. Administrator danych osobowych</h2>
              <p>
                Administratorem Twoich danych osobowych jest <strong>Infinity Tech</strong> z siedzibą
                w Zamościu, woj. lubelskie, Polska (dalej: &bdquo;Administrator&rdquo;, &bdquo;my&rdquo;, &bdquo;nas&rdquo;).
              </p>
              <div className={style.dokRamka}>
                <p>Adres siedziby: ul. Rynek Solny 1 lok. 6, 22-400 Zamość, woj. lubelskie, Polska</p>
                <p>KRS: <span>0001236454</span></p>
                <p>NIP: <span>9223090619</span></p>
                <p>REGON: <span>544554591</span></p>
                <p>E-mail: <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a></p>
              </div>
              <p>
                W sprawach dotyczących ochrony danych osobowych możesz kontaktować się z nami
                pisząc na adres e-mail wskazany powyżej. Administrator nie wyznaczył Inspektora Ochrony
                Danych (IOD), ponieważ przetwarzanie danych nie wymaga tego zgodnie z art. 37 RODO.
                Wszelkie zapytania dotyczące danych osobowych realizujemy bezpośrednio.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2>2. Jakie dane zbieramy i w jakim celu</h2>
              <p>
                Zbieramy wyłącznie dane, które sam nam przekazujesz za pośrednictwem formularzy lub narzędzi
                dostępnych w Serwisie. Nie gromadzimy danych w sposób automatyczny poza standardowymi
                informacjami technicznymi (logi serwera). Poniżej opisujemy każdy przypadek szczegółowo.
              </p>

              <h3>2.1. Formularz kontaktowy</h3>
              <p>
                Gdy wysyłasz formularz kontaktowy, przekazujesz nam swoje imię, adres e-mail,
                numer telefonu (opcjonalnie) oraz treść wiadomości. Wykorzystujemy te dane wyłącznie
                w celu odpowiedzi na Twoje zapytanie i ewentualnego podjęcia współpracy.
              </p>
              <p>
                Podanie imienia, adresu e-mail i treści wiadomości jest niezbędne do obsługi zapytania —
                bez tych danych nie będziemy w stanie się z Tobą skontaktować. Podanie numeru telefonu
                jest dobrowolne i służy wyłącznie ułatwieniu kontaktu.
              </p>

              <h3>2.2. Newsletter i lista oczekujących</h3>
              <p>
                Zapisując się do newslettera lub na listę oczekujących (np. powiadomienie o premierze
                aplikacji desktopowej), podajesz swój adres e-mail. Wykorzystujemy go wyłącznie w celu
                wysyłania Ci informacji o nowościach, usługach i produktach Infinity Tech. Podanie
                adresu e-mail jest dobrowolne, lecz niezbędne do realizacji usługi newslettera.
                Możesz zrezygnować z subskrypcji w każdej chwili, kontaktując się z nami na adres{' '}
                <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a>.
              </p>

              <h3>2.3. Chat AI (Asystent)</h3>
              <p>
                Nasz Serwis udostępnia chatbota opartego na sztucznej inteligencji. Treści, które wpisujesz
                w oknie czatu, wraz z historią rozmowy są przesyłane do modelu językowego w celu wygenerowania
                odpowiedzi. Czat Ady na stronie głównej korzysta z modelu Claude firmy Anthropic, a rozmowy na stronach
                cennika i voicebota z modelu OpenAI, bezpośrednio lub przez Vercel AI Gateway. Strona utrzymuje historię rozmowy
                w pamięci Twojej przeglądarki na czas trwania sesji. Jeśli wybierzesz wysyłkę do zespołu, edytowany przez Ciebie opis, adres e-mail i opcjonalnie numer telefonu przekazujemy przez Resend do firmowej skrzynki i stosujemy okres przechowywania jak dla formularza kontaktowego.
              </p>
              <p>
                Korzystanie z chatbota jest całkowicie dobrowolne. Zalecamy, aby nie podawać w czacie
                danych osobowych, poufnych ani wrażliwych.
              </p>

              <h3>2.4. Dane techniczne (logi serwera)</h3>
              <p>
                Serwer, na którym działa Serwis, automatycznie rejestruje standardowe informacje
                techniczne, takie jak adres IP, typ przeglądarki, system operacyjny oraz data
                i godzina odwiedzin. Dane te są wykorzystywane wyłącznie w celach technicznych
                (zapewnienie bezpieczeństwa i prawidłowego działania Serwisu) i nie są łączone
                z danymi osobowymi.
              </p>
            </section>

            {/* 3 */}
            <section>
              <h2>3. Podstawy prawne przetwarzania</h2>
              <p>
                Przetwarzamy Twoje dane osobowe na podstawie przepisów Rozporządzenia Parlamentu Europejskiego
                i Rady (UE) 2016/679 (RODO). Poniższa tabela przedstawia cele przetwarzania i odpowiadające
                im podstawy prawne.
              </p>
              {/* Table - desktop */}
              <div className="hidden md:block">
                <table className={style.dokTabela}>
                  <thead>
                    <tr>
                      <th>Cel przetwarzania</th>
                      <th>Podstawa prawna</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Odpowiedź na zapytanie z formularza kontaktowego</td>
                      <td>Art. 6 ust. 1 lit. b RODO (podjęcie działań przed zawarciem umowy) lub lit. f (prawnie uzasadniony interes — obsługa zapytań)</td>
                    </tr>
                    <tr>
                      <td>Wysyłka newslettera i powiadomień o produktach</td>
                      <td>Art. 6 ust. 1 lit. a RODO (Twoja zgoda)</td>
                    </tr>
                    <tr>
                      <td>Obsługa czatu AI (generowanie odpowiedzi)</td>
                      <td>Art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes — obsługa klienta)</td>
                    </tr>
                    <tr>
                      <td>Zapewnienie bezpieczeństwa i prawidłowego działania Serwisu (logi)</td>
                      <td>Art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes — bezpieczeństwo)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* Cards - mobile */}
              <div className={`md:hidden ${style.dokRamki}`}>
                {[
                  { cel: 'Odpowiedź na zapytanie z formularza kontaktowego', podstawa: 'Art. 6 ust. 1 lit. b RODO (podjęcie działań przed zawarciem umowy) lub lit. f (prawnie uzasadniony interes — obsługa zapytań)' },
                  { cel: 'Wysyłka newslettera i powiadomień o produktach', podstawa: 'Art. 6 ust. 1 lit. a RODO (Twoja zgoda)' },
                  { cel: 'Obsługa czatu AI (generowanie odpowiedzi)', podstawa: 'Art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes — obsługa klienta)' },
                  { cel: 'Zapewnienie bezpieczeństwa i prawidłowego działania Serwisu (logi)', podstawa: 'Art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes — bezpieczeństwo)' },
                ].map((row, i) => (
                  <div key={i} className={style.dokRamka}>
                    <p className={style.dokTytul}>{row.cel}</p>
                    <p>{row.podstawa}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4 */}
            <section>
              <h2>4. Odbiorcy danych</h2>
              <p>
                Twoje dane osobowe mogą być udostępniane podmiotom trzecim wyłącznie w zakresie niezbędnym
                do realizacji celów opisanych w niniejszej Polityce. Poniżej wskazujemy podmioty, którym
                powierzamy przetwarzanie danych.
              </p>

              <h3>Resend, Inc. (usługa e-mail)</h3>
              <p>
                Dane z formularza kontaktowego (imię, e-mail, telefon, treść wiadomości) oraz adres
                e-mail z newslettera są przekazywane do Resend w celu doręczenia wiadomości e-mail.
                Resend przetwarza dane na podstawie umowy powierzenia przetwarzania danych i standardowych
                klauzul umownych (SCC). Siedziba: Stany Zjednoczone.{' '}
                <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Polityka prywatności Resend</a>.
              </p>

              <h3>Anthropic, PBC (sztuczna inteligencja)</h3>
              <p>
                Wiadomości z czatu Ady na stronie głównej są przesyłane do API Anthropic (model Claude) w celu
                wygenerowania odpowiedzi. Anthropic nie używa danych przesyłanych przez komercyjne API do trenowania modeli,
                a ze względów bezpieczeństwa przechowuje je przez ograniczony czas, co do zasady do 30 dni.
                Siedziba: Stany Zjednoczone.{' '}
                <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Polityka prywatności Anthropic</a>.
              </p>

              <h3>OpenAI, LLC (sztuczna inteligencja)</h3>
              <p>
                Treść rozmów z Adą na stronach cennika i voicebota jest przesyłana do API OpenAI w celu wygenerowania odpowiedzi.
                Dane przesyłane przez API nie są wykorzystywane przez OpenAI do trenowania modeli
                sztucznej inteligencji. Siedziba: Stany Zjednoczone.{' '}
                <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">Polityka prywatności OpenAI</a>.
              </p>

              <h3>Google LLC (mapy)</h3>
              <p>
                Serwis korzysta z osadzenia Google Maps w sekcji kontaktowej. Google może
                rejestrować dane techniczne (adres IP, informacje o przeglądarce) oraz zapisywać
                pliki cookies w ramach działania tej usługi. Czcionki używane w Serwisie są
                hostowane lokalnie i nie wymagają połączenia z serwerami Google.
                Siedziba: Stany Zjednoczone.{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Polityka prywatności Google</a>.
              </p>

              <h3>Vercel, Inc. (hosting)</h3>
              <p>
                Serwis jest hostowany na platformie Vercel. W ramach świadczenia usługi hostingowej
                Vercel może przetwarzać dane techniczne, takie jak adres IP, informacje o przeglądarce
                oraz logi dostępu. Siedziba: Stany Zjednoczone.{' '}
                <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Polityka prywatności Vercel</a>.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2>5. Transfer danych poza Europejski Obszar Gospodarczy</h2>
              <p>
                W związku z korzystaniem z usług podmiotów mających siedzibę w Stanach Zjednoczonych
                (Resend, Anthropic, OpenAI, Google, Vercel), Twoje dane mogą być przekazywane poza Europejski Obszar
                Gospodarczy. Każdy transfer odbywa się na podstawie odpowiednich zabezpieczeń prawnych:
                standardowych klauzul umownych (SCC) zatwierdzonych przez Komisję Europejską zgodnie
                z art. 46 ust. 2 RODO lub decyzji Komisji Europejskiej stwierdzającej odpowiedni
                stopień ochrony (EU-US Data Privacy Framework), jeśli dany podmiot jest objęty
                takim programem.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2>6. Okres przechowywania danych</h2>
              <p>
                Przechowujemy Twoje dane osobowe wyłącznie przez czas niezbędny do realizacji celów,
                dla których zostały zebrane.
              </p>
              {/* Table - desktop */}
              <div className="hidden md:block">
                <table className={style.dokTabela}>
                  <thead>
                    <tr>
                      <th>Rodzaj danych</th>
                      <th>Okres przechowywania</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Formularz kontaktowy</td>
                      <td>Do 2 lat od ostatniego kontaktu, chyba że dalsze przechowywanie jest wymagane prawem</td>
                    </tr>
                    <tr>
                      <td>Newsletter / lista oczekujących</td>
                      <td>Do momentu cofnięcia zgody (wypisania się)</td>
                    </tr>
                    <tr>
                      <td>Chat AI</td>
                      <td>Historia w przeglądarce do końca sesji, u dostawcy modelu co do zasady do 30 dni. Wysłane zgłoszenie jak w formularzu kontaktowym.</td>
                    </tr>
                    <tr>
                      <td>Logi serwera</td>
                      <td>Do 30 dni</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* Cards - mobile */}
              <div className={`md:hidden ${style.dokRamki}`}>
                {[
                  { rodzaj: 'Formularz kontaktowy', okres: 'Do 2 lat od ostatniego kontaktu, chyba że dalsze przechowywanie jest wymagane prawem' },
                  { rodzaj: 'Newsletter / lista oczekujących', okres: 'Do momentu cofnięcia zgody (wypisania się)' },
                  { rodzaj: 'Chat AI', okres: 'Historia w przeglądarce do końca sesji, u dostawcy modelu co do zasady do 30 dni. Wysłane zgłoszenie jak w formularzu kontaktowym.' },
                  { rodzaj: 'Logi serwera', okres: 'Do 30 dni' },
                ].map((row, i) => (
                  <div key={i} className={style.dokRamka}>
                    <p className={style.dokTytul}>{row.rodzaj}</p>
                    <p>{row.okres}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7 */}
            <section>
              <h2>7. Pliki cookies i technologie śledzenia</h2>
              <p>
                Nasz Serwis <strong>nie stosuje własnych plików cookies</strong> ani
                narzędzi analitycznych (takich jak Google Analytics, Hotjar czy inne). Nie używamy pikseli
                śledzących, localStorage ani sessionStorage do celów profilowania lub śledzenia
                zachowań użytkowników.
              </p>
              <p>
                Usługa Google Maps osadzona w Serwisie może ustawiać własne pliki cookies.
                Szczegółowe informacje znajdziesz w polityce prywatności Google, wskazanej
                w sekcji 4.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2>8. Sztuczna inteligencja i przetwarzanie danych</h2>
              <p>
                Infinity Tech jest firmą oferującą rozwiązania oparte na sztucznej inteligencji. Pragniemy
                jasno poinformować, w jaki sposób AI jest wykorzystywana w kontekście Twoich danych.
              </p>
              <p>
                <strong>Chat AI w Serwisie</strong> jest narzędziem generującym
                odpowiedzi na podstawie modeli językowych Anthropic (Claude) i OpenAI.
                Wiadomości wpisywane w oknie czatu są przetwarzane przez model wyłącznie w celu
                wygenerowania odpowiedzi. Zgodnie z warunkami obu dostawców dane przesyłane przez interfejs API
                nie są domyślnie wykorzystywane do trenowania ich modeli.
              </p>
              <p>
                <strong>Infinity Tech nie wykorzystuje Twoich danych osobowych
                do trenowania modeli AI.</strong> Dane z formularzy kontaktowych, newslettera i czatu
                nie są używane w celach uczenia maszynowego, profilowania ani tworzenia zautomatyzowanych
                profili użytkowników.
              </p>
              <p>
                Serwis korzysta również z AI do tłumaczenia i podsumowywania artykułów informacyjnych
                w sekcji &bdquo;Świat AI&rdquo;. Proces ten dotyczy wyłącznie treści publicznych
                artykułów i nie obejmuje żadnych danych użytkowników.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2>9. Profilowanie i zautomatyzowane podejmowanie decyzji</h2>
              <p>
                Nie stosujemy profilowania ani zautomatyzowanego podejmowania decyzji w rozumieniu
                art. 22 RODO. Żadne decyzje dotyczące Twojej osoby nie są podejmowane w sposób
                wyłącznie zautomatyzowany, który wywoływałby wobec Ciebie skutki prawne lub
                w podobny sposób istotnie na Ciebie wpływał.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2>10. Twoje prawa</h2>
              <p>
                Na podstawie RODO przysługuje Ci szereg praw dotyczących Twoich danych osobowych.
                Możesz z nich skorzystać w dowolnym momencie, kontaktując się z nami na adres{' '}
                <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a>.
                Odpowiemy na Twoje żądanie bez zbędnej zwłoki, nie później niż w terminie miesiąca.
              </p>

              <div className={style.dokRamki}>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo dostępu (art. 15 RODO)</p>
                  <p>Masz prawo uzyskać potwierdzenie, czy przetwarzamy Twoje dane osobowe, oraz uzyskać dostęp do tych danych i informacji o sposobie ich przetwarzania.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do sprostowania (art. 16 RODO)</p>
                  <p>Masz prawo żądać niezwłocznego sprostowania nieprawidłowych danych osobowych lub uzupełnienia danych niekompletnych.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do usunięcia (art. 17 RODO)</p>
                  <p>Masz prawo żądać usunięcia swoich danych osobowych, gdy nie istnieje podstawa prawna do ich dalszego przetwarzania (tzw. &bdquo;prawo do bycia zapomnianym&rdquo;).</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do ograniczenia przetwarzania (art. 18 RODO)</p>
                  <p>Masz prawo żądać ograniczenia przetwarzania danych w określonych przypadkach, np. gdy kwestionujesz prawidłowość danych.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do przenoszenia danych (art. 20 RODO)</p>
                  <p>Masz prawo otrzymać swoje dane osobowe w ustrukturyzowanym, powszechnie używanym formacie nadającym się do odczytu maszynowego oraz przesłać je innemu administratorowi.</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do sprzeciwu (art. 21 RODO)</p>
                  <p>Masz prawo w dowolnym momencie wnieść sprzeciw wobec przetwarzania danych opartego na prawnie uzasadnionym interesie Administratora (art. 6 ust. 1 lit. f).</p>
                </div>
                <div className={style.dokRamka}>
                  <p className={style.dokTytul}>Prawo do cofnięcia zgody (art. 7 ust. 3 RODO)</p>
                  <p>Jeśli przetwarzanie odbywa się na podstawie zgody, możesz ją cofnąć w każdym momencie. Cofnięcie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.</p>
                </div>
              </div>

              <div className={style.dokUwaga}>
                <p className={style.dokTytul}>Prawo do wniesienia skargi</p>
                <p>
                  Jeśli uważasz, że przetwarzanie Twoich danych osobowych narusza przepisy RODO,
                  masz prawo wniesienia skargi do organu nadzorczego — <strong>Prezesa
                  Urzędu Ochrony Danych Osobowych</strong> (ul. Stawki 2, 00-193 Warszawa,{' '}
                  <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer">uodo.gov.pl</a>).
                </p>
              </div>
            </section>

            {/* 11 */}
            <section>
              <h2>11. Bezpieczeństwo danych</h2>
              <p>
                Stosujemy odpowiednie środki techniczne i organizacyjne w celu ochrony Twoich danych
                osobowych przed nieuprawnionym dostępem, utratą, zniszczeniem lub ujawnieniem.
                Komunikacja z Serwisem jest szyfrowana protokołem SSL/TLS. Dane z formularzy
                nie są przechowywane w bazie danych Serwisu — są przetwarzane wyłącznie w celu
                wysłania wiadomości e-mail. Wiadomości z chatbota nie są zapisywane na naszym serwerze.
                Dostęp do systemów wewnętrznych jest ograniczony do upoważnionych członków zespołu.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2>12. Dane dzieci</h2>
              <p>
                Serwis nie jest kierowany do osób poniżej 16. roku życia. Nie zbieramy świadomie
                danych osobowych od dzieci. Jeśli jesteś rodzicem lub opiekunem prawnym i uważasz,
                że Twoje dziecko przekazało nam swoje dane osobowe, skontaktuj się z nami na
                adres <a href="mailto:contact@infinityteam.io">contact@infinityteam.io</a>,
                a niezwłocznie podejmiemy kroki w celu ich usunięcia.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2>13. Zmiany polityki prywatności</h2>
              <p>
                Zastrzegamy sobie prawo do aktualizacji niniejszej Polityki Prywatności w przypadku
                zmian w przepisach prawa, wprowadzenia nowych usług lub zmiany sposobu przetwarzania
                danych. O istotnych zmianach poinformujemy poprzez zamieszczenie zaktualizowanej wersji
                na tej stronie wraz z nową datą aktualizacji. Zalecamy regularne zapoznawanie się
                z treścią Polityki Prywatności.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2>14. Kontakt</h2>
              <p>
                Jeśli masz pytania dotyczące niniejszej Polityki Prywatności, sposobu przetwarzania
                Twoich danych osobowych lub chcesz skorzystać z przysługujących Ci praw, skontaktuj
                się z nami:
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
