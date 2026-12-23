'use client';

import { useId } from 'react';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

interface RangeSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}

export default function RangeSlider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = '',
  onChange,
}: RangeSliderProps) {
  const id = useId();

  return (
    <div>
      <div className={k.suwakGora}>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>
          {value.toLocaleString('pl-PL')}{suffix}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={`${value.toLocaleString('pl-PL')}${suffix}`}
        onChange={(e) => onChange(Number(e.target.value))}
        className={k.suwak}
      />
      <div className={`${style.mono} ${k.suwakDol}`}>
        <span>{min.toLocaleString('pl-PL')}{suffix}</span>
        <span>{max.toLocaleString('pl-PL')}{suffix}</span>
      </div>
    </div>
  );
}
