'use client';

import Link from 'next/link';
import { ArrowUp, ChevronDown, MessageCircle, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MAX_INPUT, MAX_TURNS, opening, type ConsultationTopic, type Reply, type Message } from '@/lib/consultation';
import styles from './ConsultationPilot.module.css';

export type { ConsultationTopic } from '@/lib/consultation';
type Turn = { user: string; reply: Reply; mode: 'guided' | 'ai' };

export default function ConsultationPilot({ topic }: { topic: ConsultationTopic }) {
  const first = opening(topic);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');
  const [open, setOpen] = useState(true);
  const [review, setReview] = useState(false);
  const [finished, setFinished] = useState(false);
  const [summary, setSummary] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const submission = useRef({ key: '', payload: '' });
  const sendingRef = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const latest = turns.at(-1)?.reply ?? first;
  const limit = turns.length >= MAX_TURNS;

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [open, turns, pending, review]);
  useEffect(() => {
    if (review && !finished) editor.current?.focus({ preventScroll: true });
  }, [review, finished]);

  function showSummary() {
    setError('');
    setSummary(latest.brief || turns.map(t => t.user).join('\n').slice(0, 2400));
    setReview(true);
  }

  async function submitLead() {
    if (sendingRef.current || !consent || !email.trim() || summary.trim().length < 3) return;
    const payload = JSON.stringify({ email: email.trim(), message: summary.trim(), zgoda: consent, source: 'ada-' + topic });
    if (submission.current.payload !== payload) submission.current = { payload, key: crypto.randomUUID() };
    sendingRef.current = true;
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': submission.current.key }, body: payload,
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Nie udało się wysłać zgłoszenia.');
      setFinished(true);
    } catch (reason) {
      setError(reason instanceof TypeError ? 'Sprawdź połączenie i spróbuj ponownie.' : reason instanceof Error ? reason.message : 'Spróbuj ponownie.');
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  async function send(raw: string) {
    const value = raw.trim();
    if (!value || request.current || limit) return;
    if (latest.brief && /^(pokaż podsumowanie|podsumuj|podsumowanie)$/i.test(value)) {
      showSummary();
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setError('');
    setPending(value);
    setDraft('');
    const history: Message[] = [{ role: 'assistant', content: first.text }];
    for (const turn of turns) {
      history.push({ role: 'user', content: turn.user }, { role: 'assistant', content: turn.reply.text });
    }
    history.push({ role: 'user', content: value });
    try {
      const result = await fetch('/api/consultation', {
        method: 'POST', signal: controller.signal, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, history }),
      });
      if (!result.ok) throw new Error(result.status === 429 ? 'Poczekaj minutę i spróbuj ponownie.' : 'Nie udało się połączyć. Wyślij wiadomość ponownie.');
      const reply = await result.json();
      setTurns(previous => [...previous, { user: value, reply, mode: reply.mode }]);
    } catch (reason) {
      if (!controller.signal.aborted) {
        setError(reason instanceof TypeError ? 'Sprawdź połączenie i spróbuj ponownie.' : reason instanceof Error ? reason.message : 'Spróbuj ponownie.');
        setDraft(value);
      }
    } finally {
      if (!controller.signal.aborted) setPending('');
      request.current = null;
    }
  }

  function undo() {
    setDraft(turns.at(-1)?.user || '');
    setTurns(previous => previous.slice(0, -1));
    setError('');
    input.current?.focus();
  }

  function restart() {
    setTurns([]);
    setDraft('');
    setSummary('');
    setEmail('');
    setConsent(false);
    submission.current = { key: '', payload: '' };
    setError('');
    setReview(false);
    setFinished(false);
  }

  return (
    <section id="ada" className={styles.card} aria-label="Rozmowa z Adą">
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden="true"><MessageCircle size={23} /></span>
        <div><h2>Ada <span>· Infinity Tech</span></h2>
          <p>{topic === 'voicebot' ? 'Porozmawiaj o obsłudze telefonów' : 'Porozmawiaj o wycenie'}</p>
        </div>
        <button type="button" className={styles.toggle} onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="ada-chat" aria-label={open ? 'Zwiń rozmowę' : 'Rozwiń rozmowę'}>
          <ChevronDown size={20} className={open ? styles.up : undefined} />
        </button>
      </header>
      <div id="ada-chat" hidden={!open}>
        <p className={styles.note}>Ada korzysta z AI. Opisz proces bez danych klientów. Na końcu możesz sprawdzić opis i wysłać go zespołowi.</p>
        <div ref={log} role="log" aria-label="Historia rozmowy" aria-live="polite" tabIndex={0} className={styles.log}>
          <p className={styles.bot}><span className="sr-only">Ada: </span>{first.text}</p>
          {turns.map((t, i) => <div key={i} className={styles.pair}>
            <p className={styles.user}><span className="sr-only">Ty: </span>{t.user}</p>
            <p className={styles.bot}><span className="sr-only">Ada: </span>{t.reply.text}</p>
          </div>)}
          {pending && <div className={styles.pair}><p className={styles.user}>{pending}</p><p className={styles.bot}>Ada odpowiada…</p></div>}
        </div>
        {turns.at(-1)?.mode === 'guided' && <p className={styles.note}>Tryb podstawowy · odpowiedzi z przygotowanych scenariuszy.</p>}
        {finished ? (
          <div className={styles.review} role="status"><h3>Zgłoszenie wysłane</h3><p>Odpowiemy na {email}.</p><p className={styles.summary}>{summary}</p>
            <button type="button" className={styles.chip} onClick={restart}>Zacznij nową rozmowę</button>
          </div>
        ) : review ? (
          <form className={styles.review} onSubmit={e => { e.preventDefault(); void submitLead(); }}>
            <label htmlFor="ada-summary">Twój opis do konsultacji</label>
            <textarea ref={editor} id="ada-summary" rows={5} required minLength={3} disabled={sending} maxLength={2400} value={summary} onChange={e => setSummary(e.target.value)} />
            <label htmlFor="ada-email">E-mail do odpowiedzi</label>
            <input id="ada-email" type="email" autoComplete="email" required disabled={sending} maxLength={254} value={email} onChange={e => setEmail(e.target.value)} />
            <label className={styles.consent}><input type="checkbox" required disabled={sending} checked={consent} onChange={e => setConsent(e.target.checked)} />
              <span>Zgadzam się na kontakt w sprawie tego zgłoszenia. <Link href="/polityka-prywatnosci" target="_blank">Polityka prywatności</Link></span></label>
            {error && <p role="alert">{error}</p>}
            <div className={styles.tools}><button type="button" disabled={sending} onClick={() => setReview(false)}>Wróć do rozmowy</button>
              <button type="submit" className={styles.chip} disabled={sending || !consent || !email.trim() || summary.trim().length < 3}>{sending ? 'Wysyłanie…' : 'Wyślij zgłoszenie'}</button></div>
          </form>
        ) : (
          <div className={styles.actions}>
            {!pending && !limit && <div className={styles.choices} aria-label="Sugerowane odpowiedzi">
              {latest.chips.filter(chip => latest.brief || chip !== 'Pokaż podsumowanie').map(chip =>
                <button key={chip} type="button" className={styles.chip} onClick={() => void send(chip)}>{chip}</button>)}
            </div>}
            {error && <p role="alert" className={styles.note}>{error}</p>}
            {!limit && <form className={styles.composer} onSubmit={e => { e.preventDefault(); void send(draft); }}>
              <input ref={input} aria-label="Wiadomość do Ady" placeholder="Napisz do Ady…" maxLength={MAX_INPUT}
                value={draft} onChange={e => setDraft(e.target.value)} enterKeyHint="send" readOnly={!!pending} autoComplete="off" />
              <button type="submit" aria-label="Wyślij wiadomość" disabled={!!pending || !draft.trim()}><ArrowUp size={21} /></button>
            </form>}
            {limit && <p>Możesz teraz przejrzeć podsumowanie rozmowy.</p>}
            {!!turns.length && !pending && <div className={styles.tools}>
              <button type="button" onClick={undo}><RotateCcw size={14} /> Cofnij odpowiedź</button>
              {(limit || !latest.brief || !latest.chips.includes('Pokaż podsumowanie')) &&
                <button type="button" onClick={showSummary}>Pokaż podsumowanie</button>}
            </div>}
          </div>
        )}
      </div>
      <Link href="/#kontakt" className={styles.formLink}>Wolę zwykły formularz</Link>
    </section>
  );
}
