'use client';

import type { ProcessSelection } from '@/lib/kalkulator/types';
import { PROCESS_CATEGORIES } from '@/lib/kalkulator/constants';
import ProcessCard from '../ProcessCard';
import { style } from '@/components/wspolne';
import k from '../kalkulator.module.css';

interface ProcessSelectionStepProps {
  selections: ProcessSelection[];
  onToggle: (categoryId: string) => void;
}

export default function ProcessSelectionStep({
  selections,
  onToggle,
}: ProcessSelectionStepProps) {
  const enabledCount = selections.filter((s) => s.enabled).length;

  return (
    <div>
      <div className={k.naglowek}>
        <h2 className={style.h2Wiersz}>Które procesy chcesz zautomatyzować?</h2>
        <p>
          Wybierz minimum 1 kategorię. Zaznacz wszystkie obszary, w których Twoja firma traci czas na powtarzalne zadania.
        </p>
        <p className={k.wybrano} role="status">
          {enabledCount > 0
            ? `Wybrano: ${enabledCount} ${enabledCount === 1 ? 'kategoria' : enabledCount < 5 ? 'kategorie' : 'kategorii'}`
            : '\u00a0'}
        </p>
      </div>

      <div className={style.modulyPodstrony}>
        {PROCESS_CATEGORIES.map((category) => (
          <ProcessCard
            key={category.id}
            category={category}
            enabled={selections.find((s) => s.categoryId === category.id)?.enabled ?? false}
            onToggle={() => onToggle(category.id)}
          />
        ))}
      </div>
    </div>
  );
}
