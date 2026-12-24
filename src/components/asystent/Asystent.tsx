'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight, ChevronDown, Square, SquarePen, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ilePol, MAX_TUR, MAX_ZNAKOW, opisZlecenia, POLA_ZLECENIA, POWITANIE, PUSTE_ZLECENIE, STARTERY, STRONY,
  type Odpowiedz, type Wiadomosc, type Zdarzenie,
} from '@/lib/asystent';
import Postac, { type Nastroj } from './Postac';
import s from './asystent.module.css';

type Tura = { pytanie: string; odpowiedz: Odpowiedz };
type Etap = 'rozmowa' | 'wysylka' | 'wyslane';

const PAMIEC = 'ada-rozmowa';
const DYMEK = 'ada-dymek';

function zPamieci(): Tura[] {
  try {
    const t = JSON.parse(sessionStorage.getItem(PAMIEC) || '[]');
    return Array.isArray(t) && t.every((x) => typeof x?.pytanie === 'string' && typeof x?.odpowiedz?.text === 'string' && x.odpowiedz.zlecenie) ? t : [];
  } catch {
    return [];
  }
}

function zapisz(klucz: string, wartosc: string) {
  try { sessionStorage.setItem(klucz, wartosc); } catch { /* tryb prywatny: rozmowa po prostu nie przetrwa odświeżenia */ }
}

export default function Asystent() {
  const [otwarty, setOtwarty] = useState(false);
  const [dymek, setDymek] = useState(false);
  const [tury, setTury] = useState<Tura[]>([]);
  const [tekst, setTekst] = useState('');
  const [wToku, setWToku] = useState('');
  const [naZywo, setNaZywo] = useState('');
  const [podstawowy, setPodstawowy] = useState(false);
  const [blad, setBlad] = useState('');
  const [etap, setEtap] = useState<Etap>('rozmowa');
  const [szczegoly, setSzczegoly] = useState(false);

  const [opis, setOpis] = useState('');
  const [email, setEmail] = useState('');
  const [telefon, setTelefon] = useState('');
  const [pulapka, setPulapka] = useState('');
  const [zgoda, setZgoda] = useState(false);
  const [wysyla, setWysyla] = useState(false);
  const zgloszenie = useRef({ klucz: '', tresc: '' });

  const przycisk = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pole = useRef<HTMLTextAreaElement>(null);
  const poleOpisu = useRef<HTMLTextAreaElement>(null);
  const zapytanie = useRef<AbortController | null>(null);

  const ostatnia = tury.at(-1)?.odpowiedz;
  const zlecenie = ostatnia?.zlecenie ?? PUSTE_ZLECENIE;
  const zebrane = ilePol(zlecenie);
  const limit = tury.length >= MAX_TUR;
  const nastroj: Nastroj = etap === 'wyslane' ? 'cieszy' : wToku ? (naZywo ? 'mowi' : 'mysli') : 'spokojna';

  useEffect(() => { setTury(zPamieci()); return () => zapytanie.current?.abort(); }, []);

  // Dymek pojawia się raz na wizytę i sam znika.
  useEffect(() => {
    try { if (sessionStorage.getItem(DYMEK) || sessionStorage.getItem(PAMIEC)) return; } catch { return; }
    const pokaz = setTimeout(() => { setDymek(true); zapisz(DYMEK, '1'); }, 7000);
    const schowaj = setTimeout(() => setDymek(false), 19000);
    return () => { clearTimeout(pokaz); clearTimeout(schowaj); };
  }, []);

  // Wzrok postaci za kursorem. Tylko mysz i tylko, gdy wolno animować.
  useEffect(() => {
    if (otwarty || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let klatka = 0;
    const ruch = (e: PointerEvent) => {
      cancelAnimationFrame(klatka);
      klatka = requestAnimationFrame(() => {
        const b = przycisk.current;
        if (!b) return;
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const sila = Math.min(1, d / 160);
        b.style.setProperty('--oko-x', `${(dx / d) * 3 * sila}px`);
        b.style.setProperty('--oko-y', `${(dy / d) * 2.4 * sila}px`);
      });
    };
    addEventListener('pointermove', ruch, { passive: true });
    return () => { cancelAnimationFrame(klatka); removeEventListener('pointermove', ruch); };
  }, [otwarty]);

  // Schowany panel nie może łapać fokusu ani czytnika ekranu.
  // Po zamknięciu fokus wraca na postać.
  const bylOtwarty = useRef(false);
  useEffect(() => {
    panel.current?.toggleAttribute('inert', !otwarty);
    if (!otwarty && bylOtwarty.current) przycisk.current?.focus({ preventScroll: true });
    bylOtwarty.current = otwarty;
  }, [otwarty]);

  const zamknij = useCallback(() => setOtwarty(false), []);

  useEffect(() => {
    if (!otwarty) return;
    const telefonowy = matchMedia('(max-width: 640px)').matches;
    const klawisz = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { zamknij(); return; }
      // Na telefonie panel zasłania całą stronę, więc Tab zostaje w środku.
      if (e.key !== 'Tab' || !telefonowy || !panel.current) return;
      const cele = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not([tabindex="-1"]),textarea,[tabindex="0"]'))
        .filter((x) => x.offsetParent);
      const pierwszy = cele[0];
      const ostatni = cele.at(-1);
      if (e.shiftKey && document.activeElement === pierwszy) { e.preventDefault(); ostatni?.focus(); }
      else if (!e.shiftKey && document.activeElement === ostatni) { e.preventDefault(); pierwszy?.focus(); }
    };
    addEventListener('keydown', klawisz);
    const bylo = document.body.style.overflow;
    if (telefonowy) document.body.style.overflow = 'hidden';
    // Na telefonie nie otwieramy od razu klawiatury, bo zasłania podpowiedzi.
    const fokus = setTimeout(() => (telefonowy ? panel.current : pole.current)?.focus({ preventScroll: true }), 60);
    return () => {
      removeEventListener('keydown', klawisz);
      clearTimeout(fokus);
      if (telefonowy) document.body.style.overflow = bylo;
    };
  }, [otwarty, zamknij]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = tury.length || wToku ? log.current.scrollHeight : 0;
  }, [tury, wToku, naZywo, etap, otwarty, szczegoly]);

  useEffect(() => {
    if (etap === 'wysylka') poleOpisu.current?.focus({ preventScroll: true });
  }, [etap]);

  // Pole rośnie razem z tekstem.
  useEffect(() => {
    const p = pole.current;
    if (!p) return;
    p.style.height = 'auto';
    p.style.height = `${Math.min(p.scrollHeight, 160)}px`;
  }, [tekst, otwarty, etap]);

  async function wyslij(surowy: string) {
    const pytanie = surowy.trim();
    if (!pytanie || zapytanie.current || limit) return;
    const kontroler = new AbortController();
    zapytanie.current = kontroler;
    setBlad('');
    setTekst('');
    setNaZywo('');
    setWToku(pytanie);
    const historia: Wiadomosc[] = tury.flatMap((t): Wiadomosc[] => [
      { role: 'user', content: t.pytanie }, { role: 'assistant', content: t.odpowiedz.text.slice(0, 4000) },
    ]);
    historia.push({ role: 'user', content: pytanie });
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', signal: kontroler.signal,
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ historia }),
      });
      if (!res.ok || !res.body) {
        const b = await res.json().catch(() => null);
        throw new Error(b?.error || 'Ada nie odpowiada. Wyślij wiadomość jeszcze raz.');
      }
      const czytnik = res.body.getReader();
      const dekoder = new TextDecoder();
      let bufor = '';
      let koniec = false;
      for (;;) {
        const { done, value } = await czytnik.read();
        bufor += dekoder.decode(value, { stream: !done });
        const linie = bufor.split('\n');
        bufor = linie.pop() ?? '';
        for (const linia of linie) {
          if (!linia.trim()) continue;
          const z = JSON.parse(linia) as Zdarzenie;
          if (z.typ === 'tekst') setNaZywo(z.tekst);
          else {
            koniec = true;
            const nowe = [...tury, { pytanie, odpowiedz: z.odpowiedz }];
            setTury(nowe);
            setPodstawowy(z.tryb === 'podstawowy');
            zapisz(PAMIEC, JSON.stringify(nowe));
          }
        }
        if (done) break;
      }
      if (!koniec) throw new Error('Połączenie się urwało. Wyślij wiadomość jeszcze raz.');
    } catch (e) {
      // Przerwane pytanie wraca do pola, chyba że ktoś zaczął rozmowę od nowa.
      if (kontroler.signal.reason !== 'nowa') setTekst(pytanie);
      if (!kontroler.signal.aborted) {
        setBlad(e instanceof TypeError ? 'Brak połączenia. Sprawdź internet i wyślij jeszcze raz.' : e instanceof Error ? e.message : 'Spróbuj jeszcze raz.');
      }
    } finally {
      zapytanie.current = null;
      setWToku('');
      setNaZywo('');
    }
  }

  function nowa() {
    zapytanie.current?.abort('nowa');
    setTury([]);
    setTekst('');
    setBlad('');
    setPodstawowy(false);
    setEtap('rozmowa');
    setSzczegoly(false);
    setZgoda(false);
    zgloszenie.current = { klucz: '', tresc: '' };
    try { sessionStorage.removeItem(PAMIEC); } catch { /* nic do usunięcia */ }
    pole.current?.focus({ preventScroll: true });
  }

  function doWysylki() {
    setBlad('');
    setSzczegoly(false);
    setOpis(opisZlecenia(zlecenie) || tury.map((t) => t.pytanie).join('\n').slice(0, 3000));
    setEtap('wysylka');
  }

  async function wyslijZamowienie() {
    if (wysyla) return;
    const tresc = JSON.stringify({
      email: email.trim(), phone: telefon.trim(), message: opis.trim(), zgoda, firma_www: pulapka, source: 'ada-czat',
    });
    // Ten sam klucz przy ponowieniu, żeby zamówienie nie przyszło dwa razy.
    if (zgloszenie.current.tresc !== tresc) zgloszenie.current = { tresc, klucz: crypto.randomUUID() };
    setWysyla(true);
    setBlad('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': zgloszenie.current.klucz }, body: tresc,
      });
      const b = await res.json().catch(() => null);
      if (!res.ok || !b?.ok) throw new Error(b?.error || 'Nie udało się wysłać zamówienia. Spróbuj jeszcze raz.');
      setEtap('wyslane');
    } catch (e) {
      setBlad(e instanceof TypeError ? 'Brak połączenia. Sprawdź internet i wyślij jeszcze raz.' : e instanceof Error ? e.message : 'Spróbuj jeszcze raz.');
    } finally {
      setWysyla(false);
    }
  }

  return (
    <>
      <div className={s.start} data-schowany={otwarty || undefined}>
        {dymek && !otwarty && (
          <div className={s.dymek}>
            <button type="button" className={s.dymekTekst} onClick={() => { setDymek(false); setOtwarty(true); }}>
              Szukasz agenta AI do firmy? Pomogę go dobrać.
            </button>
            <button type="button" className={s.dymekZamknij} onClick={() => setDymek(false)} aria-label="Zamknij podpowiedź"><X size={14} /></button>
          </div>
        )}
        <button
          ref={przycisk} type="button" className={s.ludzik} aria-expanded={otwarty} aria-controls="ada-panel"
          aria-label="Porozmawiaj z Adą, asystentką AI" tabIndex={otwarty ? -1 : undefined}
          onClick={() => { setDymek(false); setOtwarty(true); }}
        >
          <Postac macha />
        </button>
      </div>

      <aside ref={panel} id="ada-panel" className={s.panel} data-otwarty={otwarty || undefined} role="dialog" aria-label="Rozmowa z Adą" tabIndex={-1}>
        <header className={s.glowka}>
          <span className={s.awatar}><Postac nastroj={nastroj} /></span>
          <div className={s.kto}>
            <h2>Ada</h2>
            <p>{wToku ? (naZywo ? 'Pisze' : 'Zastanawia się') : 'Asystentka AI'}</p>
          </div>
          {(!!tury.length || !!wToku) && (
            <button type="button" className={s.ikona} onClick={nowa} aria-label="Nowa rozmowa" title="Nowa rozmowa"><SquarePen size={19} /></button>
          )}
          <button type="button" className={s.ikona} onClick={zamknij} aria-label="Zamknij rozmowę" title="Zamknij"><X size={21} /></button>
        </header>

        <div ref={log} className={s.log} data-lenis-prevent tabIndex={0} role="log" aria-label="Przebieg rozmowy" aria-live="off">
          {!tury.length && !wToku ? (
            <div className={s.pusty}>
              <p className={s.powitanie}>{POWITANIE}</p>
              <div className={s.startery}>
                {STARTERY.map((x) => (
                  <button key={x.tytul} type="button" onClick={() => void wyslij(x.tekst)}>
                    <strong>{x.tytul}</strong><span>{x.opis}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {tury.map((t, i) => (
                <div key={i} className={s.tura}>
                  <p className={s.moja}><span className="sr-only">Ty: </span>{t.pytanie}</p>
                  <div className={s.jej}>
                    <p><span className="sr-only">Ada: </span>{t.odpowiedz.text}</p>
                    {t.odpowiedz.strona && (
                      <Link href={t.odpowiedz.strona} className={s.karta}>
                        {STRONY[t.odpowiedz.strona]}<ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {wToku && (
                <div className={s.tura}>
                  <p className={s.moja}>{wToku}</p>
                  <div className={s.jej}>
                    {naZywo ? <p>{naZywo}<i className={s.kursor} /></p> : <p className={s.mysli} aria-label="Ada się zastanawia"><i /><i /><i /></p>}
                  </div>
                </div>
              )}
            </>
          )}
          {etap === 'wyslane' && (
            <div className={s.wyslane}>
              <h3>Zamówienie wysłane</h3>
              <p>Odpiszemy na {email.trim()}, zwykle w ciągu jednego dnia roboczego. Kopię opisu zostawiam niżej.</p>
              <pre>{opis}</pre>
              <button type="button" className={s.chip} onClick={nowa}>Zacznij nową rozmowę</button>
            </div>
          )}
        </div>
        {/* Czytnik ekranu dostaje całą odpowiedź naraz, a nie każdą porcję tekstu. */}
        <p className="sr-only" role="status">{!wToku && ostatnia ? `Ada: ${ostatnia.text}` : ''}</p>

        {etap === 'wysylka' && (
          <form className={s.formularz} data-lenis-prevent onSubmit={(e) => { e.preventDefault(); void wyslijZamowienie(); }}>
            <h3>Sprawdź zamówienie</h3>
            <label htmlFor="ada-opis">Opis, możesz go poprawić</label>
            <textarea ref={poleOpisu} id="ada-opis" rows={6} required minLength={3} maxLength={4000} value={opis} disabled={wysyla} onChange={(e) => setOpis(e.target.value)} />
            <div className={s.para}>
              <div>
                <label htmlFor="ada-mail">E-mail</label>
                <input id="ada-mail" type="email" autoComplete="email" required maxLength={254} value={email} disabled={wysyla} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label htmlFor="ada-tel">Telefon (opcjonalnie)</label>
                <input id="ada-tel" type="tel" autoComplete="tel" maxLength={32} value={telefon} disabled={wysyla} onChange={(e) => setTelefon(e.target.value)} />
              </div>
            </div>
            <div className={s.pulapka} aria-hidden="true">
              <label htmlFor="ada-www">Nie wypełniaj tego pola</label>
              <input id="ada-www" tabIndex={-1} autoComplete="off" value={pulapka} onChange={(e) => setPulapka(e.target.value)} />
            </div>
            <label className={s.zgoda}>
              <input type="checkbox" required checked={zgoda} disabled={wysyla} onChange={(e) => setZgoda(e.target.checked)} />
              <span>Zgadzam się na kontakt w sprawie tego zamówienia. <Link href="/polityka-prywatnosci" target="_blank">Polityka prywatności</Link></span>
            </label>
            {blad && <p role="alert" className={s.blad}>{blad}</p>}
            <div className={s.guziki}>
              <button type="button" className={s.cichy} disabled={wysyla} onClick={() => { setBlad(''); setEtap('rozmowa'); }}>Wróć do rozmowy</button>
              <button type="submit" className={s.glowny} disabled={wysyla}>{wysyla ? 'Wysyłam' : 'Wyślij zamówienie'}</button>
            </div>
          </form>
        )}

        {etap === 'rozmowa' && (
          <footer className={s.dol}>
            {!wToku && !!ostatnia?.chips.length && !limit && (
              <div className={s.chipy} aria-label="Podpowiedzi odpowiedzi">
                {ostatnia.chips.map((c) => <button key={c} type="button" className={s.chip} onClick={() => void wyslij(c)}>{c}</button>)}
              </div>
            )}
            {zebrane > 0 && (
              <div className={s.zamowienie} data-gotowe={ostatnia?.gotowe || undefined}>
                <div className={s.zamowienieRzad}>
                  <button type="button" className={s.zwijak} aria-expanded={szczegoly} aria-controls="ada-zamowienie" onClick={() => setSzczegoly(!szczegoly)}>
                    <ChevronDown size={17} aria-hidden="true" />
                    <span>Zamówienie</span>
                    <small>{zebrane} z {POLA_ZLECENIA.length}</small>
                  </button>
                  <button type="button" className={ostatnia?.gotowe ? s.glowny : s.cichy} disabled={!!wToku} onClick={doWysylki}>Sprawdź i wyślij</button>
                </div>
                <div className={s.pasek} aria-hidden="true"><i style={{ transform: `scaleX(${zebrane / POLA_ZLECENIA.length})` }} /></div>
                {szczegoly && (
                  <dl id="ada-zamowienie" data-lenis-prevent>
                    {POLA_ZLECENIA.map(({ klucz, etykieta }) => (
                      <div key={klucz} data-puste={!zlecenie[klucz] || undefined}><dt>{etykieta}</dt><dd>{zlecenie[klucz] || 'do ustalenia'}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            )}
            {blad && <p role="alert" className={s.blad}>{blad}</p>}
            {limit ? (
              <div className={s.koniec}>
                <p>To już długa rozmowa. Wyślij zamówienie albo zacznij nową.</p>
                <button type="button" className={s.glowny} onClick={doWysylki}>Sprawdź i wyślij</button>
              </div>
            ) : (
              <form className={s.pisak} onSubmit={(e) => { e.preventDefault(); void wyslij(tekst); }}>
                <textarea
                  ref={pole} rows={1} value={tekst} maxLength={MAX_ZNAKOW} placeholder="Napisz do Ady" aria-label="Wiadomość do Ady"
                  enterKeyHint="send" onChange={(e) => setTekst(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void wyslij(tekst); }
                  }}
                />
                {wToku ? (
                  <button type="button" onClick={() => zapytanie.current?.abort()} aria-label="Zatrzymaj odpowiedź"><Square size={15} fill="currentColor" /></button>
                ) : (
                  <button type="submit" disabled={!tekst.trim()} aria-label="Wyślij wiadomość"><ArrowUp size={20} /></button>
                )}
              </form>
            )}
            <p className={s.drobne}>
              {podstawowy ? 'Tryb podstawowy, odpowiedzi według scenariusza. ' : 'Ada to AI i może się mylić. '}
              Nie podawaj danych klientów. <Link href="/polityka-prywatnosci" target="_blank">Prywatność</Link>
            </p>
          </footer>
        )}
      </aside>
    </>
  );
}
