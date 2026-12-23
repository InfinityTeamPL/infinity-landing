'use client';

import type { CompanyProfile } from '@/lib/kalkulator/types';
import { INDUSTRIES, NATIONAL_AVG_SALARY, MIN_WAGE } from '@/lib/kalkulator/constants';
import RangeSlider from '../RangeSlider';
import { style } from '@/components/wspolne';
import k from '../kalkulator.module.css';

interface CompanyInfoStepProps {
  profile: CompanyProfile;
  onUpdate: (updates: Partial<CompanyProfile>) => void;
}

export default function CompanyInfoStep({ profile, onUpdate }: CompanyInfoStepProps) {
  return (
    <div>
      <div className={k.naglowek}>
        <h2 className={style.h2Wiersz}>Dane Twojej firmy</h2>
        <p>Opcjonalne informacje, które pozwolą lepiej dopasować kalkulację.</p>
      </div>

      <div className={`${style.ramka} ${k.firma}`}>
        <label className={style.pole}>
          Nazwa firmy (opcjonalne)
          <input
            type="text"
            autoComplete="organization"
            value={profile.companyName}
            onChange={(e) => onUpdate({ companyName: e.target.value })}
            placeholder="np. ABC Sp. z o.o."
          />
        </label>

        <label className={style.pole}>
          Branża
          <select value={profile.industry} onChange={(e) => onUpdate({ industry: e.target.value })}>
            <option value="">Wybierz branżę...</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </label>

        <RangeSlider
          label="Łączna liczba pracowników w firmie"
          value={profile.totalEmployees}
          min={1}
          max={1000}
          step={1}
          onChange={(val) => onUpdate({ totalEmployees: val })}
        />

        <RangeSlider
          label="Średnie wynagrodzenie brutto w firmie"
          value={profile.avgSalary}
          min={MIN_WAGE}
          max={25_000}
          step={250}
          suffix=" zł"
          onChange={(val) => onUpdate({ avgSalary: val })}
        />
        <p className={k.uwaga}>
          Średnia krajowa: {NATIONAL_AVG_SALARY.toLocaleString('pl-PL')} zł (marzec 2026).
          Wartość domyślna — poszczególne działy mogą mieć inne stawki (konfiguracja w kroku 2).
        </p>

        <label className={style.pole}>
          E-mail do wysłania raportu (opcjonalne)
          <input
            type="email"
            autoComplete="email"
            value={profile.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
            placeholder="jan@firma.pl"
          />
        </label>
      </div>
    </div>
  );
}
