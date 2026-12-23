'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProcessResult } from '@/lib/kalkulator/types';
import { formatZl } from '@/lib/kalkulator/engine';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

interface ResultsChartProps {
  processes: ProcessResult[];
}

export default function ResultsChart({ processes }: ResultsChartProps) {
  const sorted = [...processes].sort((a, b) => b.annualSavings - a.annualSavings);
  const maxCost = Math.max(...sorted.map((p) => p.currentMonthlyCost * 12), 1);
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={k.panel}>
      <h3 className={style.h3}>Obecne koszty vs. po automatyzacji</h3>
      <p>Porównanie rocznych kosztów roboczogodzin per proces</p>

      {sorted.map((proc) => {
        const currentAnnual = proc.currentMonthlyCost * 12;
        const afterAnnual = currentAnnual - proc.annualSavings;
        const szerokosc = (kwota: number) => `${animated ? (kwota / maxCost) * 100 : 0}%`;

        return (
          <div key={proc.categoryId} className={k.porownanie}>
            <div className={k.suwakGora}>
              <span>{proc.categoryName}</span>
              <span className={k.kwota}>-{proc.automationPercentage}%</span>
            </div>
            <div className={k.slupekWiersz}>
              <span>Teraz</span>
              <div className={k.tor}>
                <div className={k.slupekTeraz} style={{ width: szerokosc(currentAnnual) }} />
              </div>
              <strong>{formatZl(currentAnnual)} zł</strong>
            </div>
            <div className={k.slupekWiersz}>
              <span>Z AI</span>
              <div className={k.tor}>
                <div className={k.slupekAi} style={{ width: szerokosc(afterAnnual) }} />
              </div>
              <strong>{formatZl(afterAnnual)} zł</strong>
            </div>
          </div>
        );
      })}
    </div>
  );
}
