'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import type { WizardState, ProcessResult, AggregateResults } from '@/lib/kalkulator/types';
import { PROCESS_CATEGORIES, NATIONAL_AVG_SALARY } from '@/lib/kalkulator/constants';
import { calculateProcessResult, calculateAggregate } from '@/lib/kalkulator/engine';
import ProgressBar from './ProgressBar';
import ProcessSelectionStep from './steps/ProcessSelectionStep';
import ProcessConfigStep from './steps/ProcessConfigStep';
import CompanyInfoStep from './steps/CompanyInfoStep';
import ResultsDashboard from './steps/ResultsDashboard';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

export default function KalkulatorWizard() {
  const [state, setState] = useState<WizardState>({
    currentStep: 0,
    selections: PROCESS_CATEGORIES.map((cat) => ({
      categoryId: cat.id,
      enabled: false,
      employeeCount: 3,
      hoursPerWeek: 20,
      selectedTaskIds: cat.tasks.map((t) => t.id),
    })),
    companyProfile: {
      companyName: '',
      industry: '',
      totalEmployees: 50,
      avgSalary: NATIONAL_AVG_SALARY,
      email: '',
    },
  });

  const containerRef = useRef<HTMLDivElement>(null);

  // Oblicz wyniki w real-time
  const results: AggregateResults = useMemo(() => {
    const enabledSelections = state.selections.filter((s) => s.enabled);
    const processResults: ProcessResult[] = enabledSelections.map((sel) => {
      const category = PROCESS_CATEGORIES.find((c) => c.id === sel.categoryId)!;
      return calculateProcessResult(sel, category, state.companyProfile.avgSalary);
    });
    return calculateAggregate(processResults, state.companyProfile);
  }, [state.selections, state.companyProfile]);

  const enabledCount = state.selections.filter((s) => s.enabled).length;

  // Nawigacja
  const goTo = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
    // Scroll to top of wizard
    setTimeout(() => {
      containerRef.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }, 100);
  }, []);

  const canGoNext = useCallback((): boolean => {
    switch (state.currentStep) {
      case 0: return enabledCount > 0;
      case 1: return enabledCount > 0;
      case 2: return true;
      default: return false;
    }
  }, [state.currentStep, enabledCount]);

  // Animacja przejść
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayStep, setDisplayStep] = useState(0);

  useEffect(() => {
    if (state.currentStep !== displayStep) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayStep(state.currentStep);
        setIsTransitioning(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [state.currentStep, displayStep]);

  // Settery stanu
  const toggleProcess = useCallback((categoryId: string) => {
    setState((prev) => ({
      ...prev,
      selections: prev.selections.map((s) =>
        s.categoryId === categoryId ? { ...s, enabled: !s.enabled } : s
      ),
    }));
  }, []);

  const updateSelection = useCallback(
    (categoryId: string, updates: Partial<WizardState['selections'][0]>) => {
      setState((prev) => ({
        ...prev,
        selections: prev.selections.map((s) =>
          s.categoryId === categoryId ? { ...s, ...updates } : s
        ),
      }));
    },
    []
  );

  const updateCompanyProfile = useCallback(
    (updates: Partial<WizardState['companyProfile']>) => {
      setState((prev) => ({
        ...prev,
        companyProfile: { ...prev.companyProfile, ...updates },
      }));
    },
    []
  );

  // Render kroku
  const renderStep = () => {
    switch (displayStep) {
      case 0:
        return (
          <ProcessSelectionStep
            selections={state.selections}
            onToggle={toggleProcess}
          />
        );
      case 1:
        return (
          <ProcessConfigStep
            selections={state.selections}
            onUpdate={updateSelection}
            results={results}
          />
        );
      case 2:
        return (
          <CompanyInfoStep
            profile={state.companyProfile}
            onUpdate={updateCompanyProfile}
          />
        );
      case 3:
        return (
          <ResultsDashboard
            results={results}
            companyProfile={state.companyProfile}
          />
        );
      default:
        return null;
    }
  };

  return (
    <section ref={containerRef} className={k.kreator} aria-label="Kalkulator">
      <ProgressBar currentStep={state.currentStep} onStepClick={goTo} />

      {/* Kontent kroku */}
      <div
        style={{
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'translateY(12px)' : 'none',
          transition: 'opacity 200ms ease, transform 200ms ease',
        }}
      >
        {renderStep()}
      </div>

      {/* Nawigacja dolna */}
      <div className={k.nawigacja}>
        {state.currentStep > 0 && (
          <button type="button" onClick={() => goTo(state.currentStep - 1)} className={style.przyciskObrys}>
            Wstecz
          </button>
        )}

        {/* Mini-podsumowanie (kroki 1-2) */}
        {state.currentStep > 0 && state.currentStep < 3 && enabledCount > 0 && (
          <span className="hidden md:block">
            Szacowane oszczędności:{' '}
            <strong className={k.kwota}>
              {Math.round(results.totalAnnualSavings).toLocaleString('pl-PL')} zł/rok
            </strong>
          </span>
        )}

        {state.currentStep < 3 && (
          <button
            type="button"
            onClick={() => goTo(state.currentStep + 1)}
            disabled={!canGoNext()}
            className={style.przyciskJasny}
          >
            {state.currentStep === 2 ? 'Oblicz ROI' : 'Dalej'}
          </button>
        )}
      </div>

      <p className={`${style.mono} ${k.zrodla}`}>Dane: GUS, ZUS, Eurostat, badania branżowe PL 2026.</p>
    </section>
  );
}
