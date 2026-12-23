'use client';

import k from './kalkulator.module.css';

const STEPS = ['Procesy', 'Konfiguracja', 'Firma', 'Wyniki'];

interface ProgressBarProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export default function ProgressBar({ currentStep, onStepClick }: ProgressBarProps) {
  return (
    <ol className={k.postep}>
      {STEPS.map((label, i) => (
        <li key={label}>
          <button
            type="button"
            disabled={i >= currentStep}
            aria-current={i === currentStep ? 'step' : undefined}
            onClick={() => onStepClick(i)}
            className={i <= currentStep ? k.osiagniety : undefined}
          >
            <span className={k.postepNumer}>{i + 1}</span>
            {label}
          </button>
        </li>
      ))}
    </ol>
  );
}
