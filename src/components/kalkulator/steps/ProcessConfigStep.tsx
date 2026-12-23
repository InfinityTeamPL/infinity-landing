'use client';

import { useState } from 'react';
import type { ProcessSelection, AggregateResults } from '@/lib/kalkulator/types';
import { PROCESS_CATEGORIES } from '@/lib/kalkulator/constants';
import { formatZl } from '@/lib/kalkulator/engine';
import RangeSlider from '../RangeSlider';
import { style } from '@/components/wspolne';
import k from '../kalkulator.module.css';

interface ProcessConfigStepProps {
  selections: ProcessSelection[];
  onUpdate: (categoryId: string, updates: Partial<ProcessSelection>) => void;
  results: AggregateResults;
}

export default function ProcessConfigStep({
  selections,
  onUpdate,
  results,
}: ProcessConfigStepProps) {
  const enabledSelections = selections.filter((s) => s.enabled);
  const [expandedId, setExpandedId] = useState<string | null>(
    enabledSelections[0]?.categoryId ?? null
  );

  return (
    <div className={k.konfiguracja}>
      {/* Lewa kolumna: konfiguracja procesów */}
      <div>
        <div className={k.naglowek}>
          <h2 className={style.h2Wiersz}>Skonfiguruj szczegóły</h2>
          <p>Dla każdego procesu podaj liczbę pracowników i czas poświęcany tygodniowo.</p>
        </div>

        {enabledSelections.map((selection) => {
          const category = PROCESS_CATEGORIES.find((c) => c.id === selection.categoryId)!;
          const isExpanded = expandedId === category.id;
          const panelId = `proces-${category.id}`;
          const ustawPracownikow = (n: number) =>
            onUpdate(category.id, { employeeCount: Math.min(500, Math.max(1, n || 1)) });

          return (
            <div key={category.id} className={k.proces}>
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpandedId(isExpanded ? null : category.id)}
                className={k.procesNaglowek}
              >
                <span>
                  <span className={k.procesNazwa}>{category.name}</span>
                  <span className={style.mono}>
                    {selection.employeeCount} os. · {selection.hoursPerWeek}h/tydz.
                  </span>
                </span>
                <span className={k.procesZnak} aria-hidden="true">+</span>
              </button>

              {/* Treść rozwinięta */}
              <div id={panelId} hidden={!isExpanded}>
                <div className={k.procesTresc}>
                  <div>
                    <label htmlFor={`${panelId}-os`} className={k.etykieta}>Liczba pracowników</label>
                    <div className={k.licznik}>
                      <button
                        type="button"
                        aria-label="Zmniejsz liczbę pracowników"
                        onClick={() => ustawPracownikow(selection.employeeCount - 1)}
                      >
                        −
                      </button>
                      <input
                        id={`${panelId}-os`}
                        type="number"
                        min={1}
                        max={500}
                        value={selection.employeeCount}
                        onChange={(e) => ustawPracownikow(Number(e.target.value))}
                      />
                      <button
                        type="button"
                        aria-label="Zwiększ liczbę pracowników"
                        onClick={() => ustawPracownikow(selection.employeeCount + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <RangeSlider
                    label="Godziny tygodniowo na te zadania"
                    value={selection.hoursPerWeek}
                    min={1}
                    max={40}
                    suffix="h"
                    onChange={(val) => onUpdate(category.id, { hoursPerWeek: val })}
                  />

                  <div role="group" aria-labelledby={`${panelId}-zadania`}>
                    <span id={`${panelId}-zadania`} className={k.etykieta}>Zadania do automatyzacji</span>
                    {category.tasks.map((task) => {
                      const isSelected = selection.selectedTaskIds.includes(task.id);
                      return (
                        <label key={task.id} className={k.zadanie}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              const newIds = isSelected
                                ? selection.selectedTaskIds.filter((id) => id !== task.id)
                                : [...selection.selectedTaskIds, task.id];
                              onUpdate(category.id, { selectedTaskIds: newIds });
                            }}
                          />
                          <span>{task.name}</span>
                          <span className={style.mono}>{Math.round(task.automationRate * 100)}% auto</span>
                        </label>
                      );
                    })}
                  </div>

                  {/* Opcjonalnie: nadpisanie wynagrodzenia */}
                  <RangeSlider
                    label="Średnie wynagrodzenie w tym dziale"
                    value={selection.customSalary || category.avgMonthlySalary}
                    min={category.salaryRange.min}
                    max={category.salaryRange.max}
                    step={500}
                    suffix=" zł"
                    onChange={(val) => onUpdate(category.id, { customSalary: val })}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prawa kolumna: podsumowanie na żywo */}
      <div className={`${style.ramka} ${k.podglad}`}>
        <h3 className={style.ramkaTytul}>Szacowane oszczędności</h3>
        <div className={k.podgladTresc}>
          <div>
            <span className={style.mono}>Rocznie</span>
            <div className={k.duzaLiczba}>{formatZl(results.totalAnnualSavings)} zł</div>
          </div>
          <div className={k.podgladSiatka}>
            {[
              ['Godziny / mies.', Math.round(results.totalMonthlyHoursSaved).toLocaleString('pl-PL')],
              ['Ekwiwalent etatów', results.fteEquivalent],
              ['ROI (1 rok)', `${results.roiPercent}%`],
              ['Zwrot w', `${results.paybackMonths} mies.`],
            ].map(([nazwa, wartosc]) => (
              <div key={nazwa}>
                <span className={style.mono}>{nazwa}</span>
                <div className={k.liczba}>{wartosc}</div>
              </div>
            ))}
          </div>
          <div>
            {results.processes.map((proc) => (
              <div key={proc.categoryId} className={k.para}>
                <span>{proc.categoryName}</span>
                <strong>{formatZl(proc.annualSavings)} zł</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
