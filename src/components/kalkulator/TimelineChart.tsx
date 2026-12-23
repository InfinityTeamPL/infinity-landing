'use client';

import { useEffect, useRef, useState } from 'react';
import type { YearProjection } from '@/lib/kalkulator/types';
import { formatZl } from '@/lib/kalkulator/engine';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

interface TimelineChartProps {
  years: YearProjection[];
  implementationCost: number;
}

export default function TimelineChart({ years, implementationCost }: TimelineChartProps) {
  const maxCumulative = Math.max(...years.map((y) => Math.abs(y.cumulative)), 1);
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
      <h3 className={style.h3}>Skumulowane oszczędności (5 lat)</h3>
      <div className={k.duzaLiczba}>{formatZl(years[4]?.cumulative ?? 0)} zł</div>
      <span className={style.mono}>Koszt wdrożenia: {formatZl(implementationCost)} zł (rok 1)</span>

      {/* Wykres słupkowy */}
      <div className={k.lata}>
        {years.map((y) => {
          const ratio = Math.abs(y.cumulative) / maxCumulative;
          return (
            <div key={y.year} className={k.rok}>
              <span>{formatZl(y.cumulative)} zł</span>
              <div className={k.rokSlupek} style={{ height: animated ? Math.max(ratio * 150, 8) : 8 }} />
              <span>Rok {y.year}</span>
              <span>×{y.efficiencyMultiplier.toFixed(2)}</span>
            </div>
          );
        })}
      </div>

      <p className={k.uwaga} style={{ marginTop: '1rem' }}>+15% wzrost efektywności AI rocznie (compound)</p>
    </div>
  );
}
