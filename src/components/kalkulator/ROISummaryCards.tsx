'use client';

import { useEffect, useRef, useState } from 'react';
import type { AggregateResults } from '@/lib/kalkulator/types';
import { formatZl } from '@/lib/kalkulator/engine';
import k from './kalkulator.module.css';

interface ROISummaryCardsProps {
  results: AggregateResults;
}

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const animated = useRef(false);

  useEffect(() => {
    if (animated.current || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    animated.current = true;
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);

  if (suffix === ' zł') {
    return <span>{formatZl(display)} zł</span>;
  }
  return (
    <span>
      {display.toLocaleString('pl-PL')}{suffix}
    </span>
  );
}

export default function ROISummaryCards({ results }: ROISummaryCardsProps) {
  const cards = [
    {
      label: 'Roczne oszczędności netto',
      value: Math.round(results.totalAnnualSavings),
      suffix: ' zł',
      highlight: true,
    },
    {
      label: 'ROI (pierwszy rok)',
      value: results.roiPercent,
      suffix: '%',
    },
    {
      label: 'Zwrot inwestycji',
      value: results.paybackMonths,
      suffix: ' mies.',
    },
    {
      label: 'Godziny zaoszczędzone / rok',
      value: Math.round(results.totalAnnualHoursSaved),
      suffix: 'h',
    },
    {
      label: 'Ekwiwalent etatów',
      value: results.fteEquivalent,
      suffix: '',
    },
    {
      label: 'Ulga podatkowa (robotyzacja)',
      value: Math.round(results.taxRelief),
      suffix: ' zł',
    },
  ];

  return (
    <div className={k.kpi}>
      {cards.map((card) => (
        <div key={card.label} className={`${k.kpiPole}${card.highlight ? ` ${k.kpiGlowne}` : ''}`}>
          <div className={k.kpiLiczba}>
            <AnimatedNumber value={card.value} suffix={card.suffix} />
          </div>
          <p>{card.label}</p>
        </div>
      ))}
    </div>
  );
}
