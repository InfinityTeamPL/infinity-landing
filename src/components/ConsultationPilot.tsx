'use client';

import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, Check, MessageSquare } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import styles from './ConsultationPilot.module.css';

export type ConsultationTopic = 'voicebot' | 'pricing';

const QUESTIONS = {
  voicebot: [
    { label: 'Proces', text: 'Jakimi telefonami miałby zajmować się Twój voicebot?', placeholder: 'Np. odbierać telefony od pacjentów i umawiać wizyty', example: 'Odbierać telefony od pacjentów i umawiać wizyty' },
    { label: 'Skala', text: 'Ile takich połączeń macie w typowym tygodniu?', placeholder: 'Np. około 150 telefonów', choices: ['Do 50', '50–200', 'Ponad 200'] },
    { label: 'System', text: 'Z jakim systemem voicebot ma współpracować?', placeholder: 'Np. Google Calendar, CRM, system rejestracji', choices: ['Bez integracji'] },
  ],
  pricing: [
    { label: 'Proces', text: 'Co w Twojej firmie chcesz zautomatyzować?', placeholder: 'Np. zebrać faktury i przygotować paczkę przelewów', example: 'Zbierać faktury z KSeF i przygotowywać paczki przelewów' },
    { label: 'Skala', text: 'Jak często wykonujecie tę pracę i ile jej jest?', placeholder: 'Np. codziennie, około 200 faktur miesięcznie', choices: ['Codziennie', 'Kilka razy w tygodniu', 'Rzadziej'] },
    { label: 'System', text: 'W jakim systemie robicie to dzisiaj?', placeholder: 'Np. Excel, Subiekt, CRM', choices: ['Bez stałego systemu'] },
  ],
};

const EMPTY_ANSWERS = ['', '', ''];
const REVIEW_STEP = 3;
const FINISHED_STEP = 4;
const MAX_ANSWER = 500;
const MAX_SUMMARY = 1800;

export default function ConsultationPilot({ topic }: { topic: ConsultationTopic }) {
  const id = useId();
  const panelId = id + '-panel';
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const [editedSummary, setEditedSummary] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const questions = QUESTIONS[topic];
  const question = questions[step];
  const summary = editedSummary ?? [
    topic === 'voicebot' ? 'Temat: wdrożenie voicebota' : 'Temat: wycena automatyzacji',
    ...questions.map(({ label }, index) => label + ': ' + (answers[index].trim() || 'Do ustalenia')),
  ].join('\n');

  useEffect(() => {
    if (expanded) stepHeading.current?.focus();
  }, [expanded, step]);

  function updateAnswer(value: string) {
    setAnswers((previous) => previous.map((answer, index) => index === step ? value : answer));
    setEditedSummary(null);
  }

  function advance(value: string) {
    if (value !== answers[step]) updateAnswer(value);
    setStep(step + 1);
  }

  function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!summary.trim() || !email.trim()) return;
    setStep(FINISHED_STEP);
  }

  function restart() {
    setAnswers(EMPTY_ANSWERS);
    setEditedSummary(null);
    setEmail('');
    setStep(0);
  }

  return (
    <section className={styles.card} aria-labelledby={id + '-title'}>
      <div className={styles.header}>
        <span className={styles.mark}><MessageSquare size={20} aria-hidden="true" /></span>
        <div>
          <h2 id={id + '-title'}>Opisz proces do automatyzacji</h2>
          <p>Trzy krótkie pytania. Na końcu dostaniesz podsumowanie, które możesz poprawić.</p>
        </div>
      </div>
      <button type="button" className={styles.action} aria-expanded={expanded} aria-controls={panelId}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Zwiń rozmowę' : step > 0 ? 'Wróć do rozmowy' : 'Rozpocznij rozmowę'}
        <ArrowDown size={16} aria-hidden="true" className={expanded ? styles.up : undefined} />
      </button>

      <div className={styles.panel} id={panelId} hidden={!expanded}>
        <p className={styles.preview}>Podgląd testowy. Użyj przykładowych danych. Odpowiedzi nie są wysyłane.</p>
        {step < FINISHED_STEP && (
          <ol className={styles.progress} aria-label="Etapy rozmowy">
            {[...questions.map(({ label }) => label), 'Podsumowanie'].map((label, index) => (
              <li key={label} aria-current={index === step ? 'step' : undefined}
                className={index <= step ? styles.reached : undefined}>{label}</li>
            ))}
          </ol>
        )}

        {question && (
          <form onSubmit={(event) => {
            event.preventDefault();
            advance(answers[step].trim());
          }}>
            {step > 0 && answers[step - 1] && <p className={styles.reply}>{answers[step - 1]}</p>}
            <h3 ref={stepHeading} tabIndex={-1} className={styles.question}>{question.text}</h3>
            {question.choices && (
              <div className={styles.choices}>
                {question.choices.map((choice) => (
                  <button key={choice} type="button" className={styles.choice} onClick={() => advance(choice)}>{choice}</button>
                ))}
              </div>
            )}
            <label className={styles.field}>
              <span>{step === 0 ? 'Twój opis procesu' : 'Własna odpowiedź'}</span>
              <textarea rows={step === 0 ? 3 : 2} maxLength={MAX_ANSWER} value={answers[step]}
                placeholder={question.placeholder} onChange={(event) => updateAnswer(event.target.value)} />
            </label>
            {question.example && (
              <button type="button" className={styles.textButton} onClick={() => updateAnswer(question.example)}>
                Użyj przykładowej odpowiedzi
              </button>
            )}
            <div className={styles.controls}>
              {step > 0 && (
                <button type="button" className={styles.secondary} onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Wstecz
                </button>
              )}
              {step > 0 && (
                <button type="button" className={styles.textButton} onClick={() => advance('')}>Pomiń</button>
              )}
              <button type="submit" className={styles.action}
                disabled={answers[step].trim().length < (step === 0 ? 8 : 1)}>
                Dalej <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        {step === REVIEW_STEP && (
          <form onSubmit={finish}>
            <h3 ref={stepHeading} tabIndex={-1} className={styles.question}>Czy dobrze opisaliśmy Twój proces?</h3>
            <label className={styles.field}>
              <span>Podsumowanie zgłoszenia</span>
              <textarea rows={6} required maxLength={MAX_SUMMARY} value={summary}
                onChange={(event) => setEditedSummary(event.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Przykładowy adres e-mail</span>
              <input type="email" autoComplete="off" required maxLength={254} placeholder="np. test@example.com"
                value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <div className={styles.controls}>
              <button type="button" className={styles.secondary} onClick={() => setStep(step - 1)}>
                <ArrowLeft size={16} aria-hidden="true" /> Wstecz
              </button>
              <button type="submit" className={styles.action} disabled={!summary.trim() || !email.trim()}>
                Zakończ podgląd <Check size={16} aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        {step === FINISHED_STEP && (
          <div className={styles.complete}>
            <h3 ref={stepHeading} tabIndex={-1}><Check size={20} aria-hidden="true" /> Podgląd zakończony</h3>
            <p>W działającej wersji w tym momencie zespół dostałby Twój opis i dane kontaktowe.</p>
            <button type="button" className={styles.secondary} onClick={restart}>Zacznij od nowa</button>
          </div>
        )}
        <Link href="/#kontakt" className={styles.formLink}>Przejdź do zwykłego formularza kontaktowego</Link>
      </div>
    </section>
  );
}
