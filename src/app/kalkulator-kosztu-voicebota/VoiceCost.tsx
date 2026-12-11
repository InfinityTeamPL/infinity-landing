'use client';
import { useState } from 'react';

const fields = [
  ['Połączenia z agentem miesięcznie', '300'],
  ['Średnia długość rozmowy (min)', '2'],
  ['Łączna stawka za minutę (zł netto)', ''],
  ['Stałe opłaty miesięczne z utrzymaniem (zł netto)', '249'],
  ['Jednorazowe wdrożenie (zł netto)', '5000'],
];
const currency = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' });

export default function VoiceCost() {
  const [values, setValues] = useState(fields.map(([, initial]) => initial));
  const parsed = values.map(value => /^\d{1,9}([,.]\d{1,4})?$/.test(value.trim()) ? Number(value.replace(',', '.')) : NaN);
  const [calls, duration, rate, fixed, setup] = parsed;
  const minutes = calls * duration;
  const monthly = fixed + minutes * rate;
  const valid = parsed.every(Number.isFinite) && Number.isInteger(calls);
  const needsRate = !values[2].trim() && Number.isInteger(calls) && [duration, fixed, setup].every(Number.isFinite);
  return <section aria-label="Symulacja kosztów" className="rounded-2xl border p-5" style={{ borderColor: 'var(--border-soft)', background: 'var(--surface-1)' }}>
    <p className="mb-5 text-sm">Wartości początkowe to przykładowy ruch i ceny startowe Infinity Tech. Możesz zmienić każdą pozycję. Do stałych opłat dodaj np. abonament za numer.</p>
    <div className="grid gap-4 sm:grid-cols-2">{fields.map(([label], index) => <label key={label} className="grid gap-1 text-sm">{label}
      <input inputMode={index === 0 ? 'numeric' : 'decimal'} maxLength={14} placeholder={index === 2 ? 'np. 0,50' : undefined} value={values[index]}
        onChange={event => setValues(values.map((v, i) => i === index ? event.target.value : v))}
        className="min-w-0 rounded-lg border p-3 text-base" style={{ background: 'var(--bg-page)', borderColor: 'var(--border-soft)' }} /></label>)}</div>
    <div aria-live="polite" className="mt-6 grid gap-2">
      {Number.isInteger(calls) && Number.isFinite(minutes) && <p>Minuty miesięcznie: <strong>{minutes.toLocaleString('pl-PL')}</strong></p>}
      {valid ? <><p>Miesiąc obsługi: <strong>{currency.format(monthly)}</strong></p><p>Pierwszy miesiąc z wdrożeniem: <strong>{currency.format(monthly + setup)}</strong></p></> :
        needsRate ? <p>Podaj łączną stawkę za minutę, żeby wyliczyć koszt. Do {currency.format(fixed)} opłat stałych doliczamy koszt {minutes.toLocaleString('pl-PL')} min rozmów.</p> :
        <p>Uzupełnij wszystkie pola liczbami nieujemnymi. Liczbę połączeń podaj w całości.</p>}
    </div>
  </section>;
}
