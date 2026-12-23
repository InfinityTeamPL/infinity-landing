import KalkulatorWizard from '@/components/kalkulator/KalkulatorWizard';
import {
  ListaCech, NaglowekStrony, PasKontaktu, Podstrona, Przycisk, Wiersz, style,
} from '@/components/wspolne';

export default function KalkulatorPage() {
  return (
    <Podstrona tutaj="Kalkulator ROI">
      <div className="print:hidden">
        <NaglowekStrony
          tytul="Kalkulator ROI Automatyzacji AI"
          lead="Policz, ile godzin i pieniędzy pochłania dziś powtarzalna praca w Twojej firmie. I ile z tego realnie da się odzyskać. Szacunek opieramy na danych o kosztach pracy w Polsce (GUS, ZUS)."
        >
          <ul className={style.punkty}>
            <li><strong>2 minuty</strong> na wypełnienie</li>
            <li>Wynik <strong>w złotówkach i godzinach</strong></li>
            <li><strong>Bez zapisu</strong> i bez e-maila</li>
          </ul>
        </NaglowekStrony>
      </div>

      <KalkulatorWizard />

      {/* Treść wyjaśniająca, także pod SEO (zapytania o koszty i zwrot z automatyzacji) */}
      <div className="print:hidden">
        <Wiersz tytul="Jak liczymy zwrot z automatyzacji">
          <p>
            Punktem wyjścia jest koszt godziny pracy w Twojej firmie. Nie samo wynagrodzenie brutto, tylko pełny
            koszt pracodawcy razem ze składkami. Mnożymy go przez liczbę godzin, które dziś idą na powtarzalne
            zadania: odbieranie tych samych telefonów, przepisywanie danych między systemami, wypełnianie
            dokumentów według stałego wzoru.
          </p>
          <p>
            Od tej kwoty odejmujemy koszt wdrożenia i miesięcznego utrzymania agenta. To, co zostaje, jest
            oszczędnością, ale traktuj ją jako szacunek, a nie obietnicę. Rzeczywisty wynik zależy od tego, jak
            uporządkowane są Wasze dane i ile wyjątków ma proces.
          </p>
        </Wiersz>

        <Wiersz tytul="Czego nie uwzględnia kalkulator">
          <p>
            Uczciwie: kilku rzeczy nie da się sensownie policzyć w formularzu. Nie wyceniamy tu wartości
            połączeń odebranych po godzinach, których dziś w ogóle nie obsługujecie, ani tego, że pracownik
            przestaje wykonywać zadanie, którego szczerze nie znosi. W drugą stronę działa to tak samo: nie
            liczymy czasu, który Wasz zespół poświęci na wdrożenie i testy.
          </p>
          <p>
            Dlatego wynik z kalkulatora traktujemy jako punkt startu do rozmowy, a nie jako ofertę. Na audycie
            liczymy to na Waszych realnych danych.
          </p>
        </Wiersz>

        <Wiersz tytul="Co przygotować przed rozmową">
          <ListaCech
            pozycje={[
              'Ile telefonów, e-maili albo zgłoszeń przychodzi dziennie i w jakich godzinach',
              'Kto się nimi dziś zajmuje i ile mniej więcej czasu to zajmuje',
              'Jakie pytania powtarzają się najczęściej',
              'Z jakich systemów korzystacie (CRM, kalendarz, system kadrowy, telefonia)',
              'Gdzie jest granica, za którą sprawę musi przejąć człowiek',
            ]}
          />
        </Wiersz>

        <PasKontaktu
          tytul="Wynik wygląda obiecująco?"
          opis="Umów bezpłatną rozmowę. Przejdziemy przez Wasz proces i policzymy to samo na prawdziwych liczbach. Jeśli wyjdzie, że automatyzacja się nie opłaca, powiemy to wprost."
        >
          <Przycisk href="/#kontakt" wariant="ciemny">Umów bezpłatną konsultację</Przycisk>
          <Przycisk href="/cennik" wariant="obrysCiemny">Zobacz orientacyjne koszty</Przycisk>
        </PasKontaktu>
      </div>
    </Podstrona>
  );
}
