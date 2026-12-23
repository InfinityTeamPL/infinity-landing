'use client';

import { Check } from 'lucide-react';
import type { ProcessCategory } from '@/lib/kalkulator/types';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

interface ProcessCardProps {
  category: ProcessCategory;
  enabled: boolean;
  onToggle: () => void;
}

export default function ProcessCard({ category, enabled, onToggle }: ProcessCardProps) {
  return (
    <button type="button" aria-pressed={enabled} onClick={onToggle} className={k.karta}>
      <h3 className={style.h3}>{category.name}</h3>
      <span className={k.znacznik} aria-hidden="true">
        {enabled && <Check className="w-4 h-4" strokeWidth={3.5} />}
      </span>
      <p>{category.description}</p>
      <span className={k.kartaDane}>
        <span>
          {category.keyMetric.label}: {category.keyMetric.value}
        </span>
        <span>Śr. pensja: {category.avgMonthlySalary.toLocaleString('pl-PL')} zł / m-c</span>
      </span>
    </button>
  );
}
