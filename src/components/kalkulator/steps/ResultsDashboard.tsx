'use client';

import type { AggregateResults, CompanyProfile } from '@/lib/kalkulator/types';
import { formatZl } from '@/lib/kalkulator/engine';
import ROISummaryCards from '../ROISummaryCards';
import SavingsBreakdownTable from '../SavingsBreakdownTable';
import ResultsChart from '../ResultsChart';
import TimelineChart from '../TimelineChart';
import ExportButton from '../ExportButton';
import { Przycisk, style } from '@/components/wspolne';
import k from '../kalkulator.module.css';

interface ResultsDashboardProps {
  results: AggregateResults;
  companyProfile: CompanyProfile;
}

export default function ResultsDashboard({ results, companyProfile }: ResultsDashboardProps) {
  return (
    <div className={k.wyniki} id="kalkulator-results">
      {/* Nagłówek */}
      <div className={k.naglowek} style={{ marginBottom: 0 }}>
        <h2 className={style.h2Wiersz}>
          {companyProfile.companyName
            ? `Raport ROI dla ${companyProfile.companyName}`
            : 'Twój raport ROI automatyzacji'}
        </h2>
        <p>
          Szacunek na podstawie średnich rynkowych dla Polski (marzec 2026) i procesów, które zaznaczyłeś
        </p>
      </div>

      <ROISummaryCards results={results} />
      <SavingsBreakdownTable processes={results.processes} />

      <div className={k.wykresy}>
        <ResultsChart processes={results.processes} />
        <TimelineChart
          years={results.compoundYears}
          implementationCost={results.estimatedImplementationCost}
        />
      </div>

      {/* Redukcja błędów */}
      <div className={k.panel}>
        <h3 className={style.h3}>Redukcja błędów dzięki AI</h3>
        <p>
          Te odsetki to średnie dla danego typu zadania, nie pomiar w Twojej firmie. Różnica jest
          największa tam, gdzie chodzi o przepisywanie danych z jednego miejsca w drugie. Przy
          sprawach nietypowych, reklamacji z awanturą, wyjątku w umowie, agent nadal powinien
          oddawać decyzję człowiekowi.
        </p>
        <div className={k.bledy}>
          {results.processes.map((proc) => (
            <div key={proc.categoryId}>
              <span className={k.etykieta}>{proc.categoryName}</span>
              <span className={style.mono}>Błędy (ludzie): {proc.errorReduction.before}%</span>
              <div className={k.tor} style={{ margin: '0.3rem 0 0.7rem' }}>
                <div className={k.slupekTeraz} style={{ width: `${Math.min(proc.errorReduction.before * 10, 100)}%` }} />
              </div>
              <span className={style.mono}>Błędy (AI): {proc.errorReduction.after}%</span>
              <div className={k.tor} style={{ marginTop: '0.3rem' }}>
                <div className={k.slupekAi} style={{ width: `${Math.min(proc.errorReduction.after * 10, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ulga podatkowa */}
      <div className={`${k.panel} ${k.ulga}`}>
        <div>
          <h3 className={style.h3}>Ulga na robotyzację (50% odliczenia)</h3>
          <p>
            Ustawa obowiązuje od 2022 do 2026 roku i pozwala odliczyć od podstawy opodatkowania
            połowę kosztów wdrożenia.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Kwota obok to arytmetyka, nie decyzja urzędu skarbowego. Przepis celuje przede wszystkim
            w roboty przemysłowe i oprogramowanie potrzebne do ich uruchomienia, więc to, czy wdrożenie
            samego agenta AI się kwalifikuje, przesądzi Twoja księgowość. Zapytaj o to, zanim wpiszesz
            tę pozycję do budżetu.
          </p>
        </div>
        <div>
          <div className={k.duzaLiczba}>{formatZl(results.taxRelief)} zł</div>
          <span className={style.mono}>szacowana ulga</span>
        </div>
      </div>

      {/* Zastrzeżenia do liczb */}
      <div className={k.panel}>
        <h3 className={style.h3}>Zanim potraktujesz to jako budżet</h3>
        <p>
          Koszt wdrożenia w tabeli wyżej to nie oferta, tylko reguła kciuka: 2,5 razy miesięczna
          oszczędność, nie mniej niż 5 000 zł netto. Prawdziwa wycena zależy głównie od tego, ile
          systemów trzeba ze sobą połączyć i czy dane są już w jednym miejscu, czy dopiero trzeba je
          pozbierać.
        </p>
        <p>
          Wykres pięcioletni zakłada, że oszczędność rośnie o 15% rocznie. To założenie, nie pomiar.
          Bierze się z tego, że modele tanieją, a raz wdrożony agent z czasem obsługuje więcej
          przypadków. Równie dobrze może wyjść płasko, jeśli po pierwszym roku nikt nie będzie go
          rozwijał. Pięcioletnich danych z wdrożeń AI nikt na razie nie ma, więc to prognoza, a nie
          historia.
        </p>
        <p>
          Kalkulator nie powie Ci, kiedy to się nie opłaca, więc powiemy my. Nie ma sensu
          automatyzować procesu, który zajmuje kilka godzin w miesiącu, bo samo wdrożenie zje całą
          oszczędność. Nie ma też sensu, jeśli każda sprawa wygląda inaczej i nie da się z niej
          wyciągnąć schematu, albo jeśli dane siedzą na papierze i w głowie jednej osoby. W tym
          ostatnim przypadku najpierw trzeba uporządkować proces. AI dokładamy dopiero potem.
        </p>
        <p>
          Czego tu nie ma, a w budżecie będzie: utrzymanie po wdrożeniu, czyli 249, 499 albo 799 zł
          netto miesięcznie zależnie od pakietu, plus koszt zapytań do modelu u dostawcy. Do tego
          czas Twojego zespołu na testy i poprawki w pierwszych tygodniach, którego nikt nigdy nie
          wpisuje do arkusza. Osobna sprawa: zaoszczędzone godziny nie zamieniają się same w
          gotówkę. Jeśli nikt nie odchodzi z firmy, korzyść polega na tym, że te same osoby robią
          coś innego. Warto z góry wiedzieć, co konkretnie.
        </p>
        <p>
          Co warto mieć przed rozmową: dostęp do systemu, w którym proces naprawdę żyje (CRM,
          skrzynka, arkusz), i kilkanaście prawdziwych przykładów spraw, koniecznie razem z tymi
          nietypowymi. Potrzebna jest też jedna osoba, która może zdecydować, co agent załatwia sam,
          a co odsyła do człowieka. Ten ostatni punkt pomija się najczęściej i to przez niego
          wdrożenia się przeciągają.
        </p>
      </div>

      {/* Podsumowanie + CTA */}
      <div className={k.podsumowanie}>
        <h3 className={style.h3}>Łączna roczna oszczędność netto</h3>
        <div className={k.duzaLiczba}>{formatZl(results.totalAnnualSavings)} zł</div>
        <p>
          + {formatZl(results.taxRelief)} zł ulgi podatkowej • ROI {results.roiPercent}% • zwrot w {results.paybackMonths} mies.
        </p>
        <div className={`${style.akcje} print:hidden`}>
          <Przycisk href="/#kontakt">Umów bezpłatną konsultację</Przycisk>
          <ExportButton />
        </div>
      </div>

      {/* Disclaimer */}
      <p className={k.uwaga}>
        * Kalkulacje szacunkowe na podstawie średnich rynkowych dla Polski (marzec 2026).
        Dane: GUS, ZUS, Eurostat, badania branżowe. Koszt pracodawcy uwzględnia ZUS (20,48%),
        miesiąc liczymy jako 168 godzin pracy. U Ciebie wyjdzie inaczej, bo liczby zależą od tego,
        jak proces wygląda naprawdę. To punkt wyjścia do rozmowy, nie obietnica.
      </p>
    </div>
  );
}
