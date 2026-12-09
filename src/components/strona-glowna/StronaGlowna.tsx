'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Linkedin, Mail } from 'lucide-react';
import { handleMailto } from '@/lib/mailto';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import {
  AWATARY, CYTATY, FAQ, HERO, KANALY, KIEDY_NIE, KROKI, MENU, OPENCLAW_LICZBY,
  REALIZACJE, SILNIK_CECHY, SKROTY, SOCIAL, STATYSTYKI, STOS, TERMINAL_ROZMOWA,
  TERMINAL_START, USLUGI, WYROZNIKI,
} from './tresc';
import s from './strona-glowna.module.css';

const StaggeredMenu = dynamic(() => import('@/components/StaggeredMenu'), { ssr: false });
// three.js ładuje się osobno, po treści: węzeł to dekoracja, nie powód do czekania.
const Wezel = dynamic(() => import('./Wezel'), { ssr: false });

// Strona główna. Hero to plakat na pomarańczowym gradiencie z węzłem 3D
// narysowanym atramentem. Reszta strony stoi na czerni: tabele specyfikacji,
// siatki modułów, pigułki w monospace. Nagłówki w Anton.

/** Czy użytkownik prosi o ograniczony ruch. Startuje od true, żeby pierwszy
 *  render (i SSR) był statyczny, a ruch dochodził dopiero po sprawdzeniu. */
function useOgraniczonyRuch(): boolean {
  const [ograniczony, setOgraniczony] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const zmiana = () => setOgraniczony(mq.matches);
    zmiana();
    mq.addEventListener('change', zmiana);
    return () => mq.removeEventListener('change', zmiana);
  }, []);
  return ograniczony;
}

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// Strona główna ma jeden, ciemny wygląd: menu, stopka i czat biorą kolory
// z [data-theme], więc ustawiamy dark na czas pobytu tutaj. Przełącznik motywu
// jest tu schowany (globals.css). Nie zapisujemy tego w localStorage, więc na
// pozostałych stronach zostaje motyw, który użytkownik wybrał.
function useCiemnyMotyw() {
  useEffect(() => {
    const html = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    const poprzedni = html.getAttribute('data-theme');
    const poprzedniKolor = meta?.getAttribute('content') ?? null;
    html.setAttribute('data-theme', 'dark');
    meta?.setAttribute('content', '#050505');
    window.dispatchEvent(new CustomEvent('themechange', { detail: 'dark' }));
    return () => {
      if (poprzedni) html.setAttribute('data-theme', poprzedni);
      if (poprzedniKolor) meta?.setAttribute('content', poprzedniKolor);
      window.dispatchEvent(new CustomEvent('themechange', { detail: poprzedni }));
    };
  }, []);
}

function Hero({ ograniczony }: { ograniczony: boolean }) {
  return (
    <section className={s.hero} aria-labelledby="hero-g">
      <div className={s.heroTlo} aria-hidden="true" />
      <p className={s.znakWodny} aria-hidden="true">
        Infinity
      </p>
      <Wezel
        ograniczony={ograniczony}
        className={s.heroWezel}
        linie={0x140500}
        linieKrycie={0.28}
        punkty={0xf7f1ea}
        punktyKrycie={0.85}
      />

      <div className={s.heroSiatka}>
        <div className={s.heroLewa}>
          <p className={s.podtytul}>{HERO.podtytul}</p>
          <h1 id="hero-g" className={s.h1}>
            {/* Spacje między wierszami są potrzebne czytnikom i wyszukiwarkom:
                bez nich tekst nagłówka skleja się w „Zautomatyzujfirmęz”. */}
            <span className={s.wiersz}>Zautomatyzuj</span>{' '}
            <span className={s.wiersz}>firmę</span>{' '}
            <span className={s.wiersz}>z agentami AI</span>
          </h1>
        </div>

        <figure className={s.kadr}>
          <div className={s.kadrTlo} aria-hidden="true" />
          <blockquote className={s.kadrTresc}>
            <p className={s.kadrPytanie}>„O której jest autobus z Gryfic do Pobierowa?”</p>
            <p className={s.kadrOdpowiedz}>Cytuje źródło rozkładu. Jak czegoś nie ma, mówi, że nie ma.</p>
          </blockquote>
          <figcaption className={s.kadrPodpis}>
            <a href={HERO.demoUrl} target="_blank" rel="noopener noreferrer">
              Demo PKS Gryfice, możesz z nim porozmawiać
            </a>
          </figcaption>
        </figure>

        <div className={s.heroDol}>
          <p className={s.lead}>{HERO.lead}</p>
          <div className={s.akcje}>
            <a href="#kontakt" className={s.przyciskCiemny}>
              {HERO.cta}
            </a>
            <a href="#o-nas" className={s.linkCiemny}>
              {HERO.ctaDrugie}
            </a>
          </div>
        </div>

        <div className={s.heroStopka}>
          <div className={s.spolecznosci}>
            <a href="https://x.com/InfinityTech_PL" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <XIcon className={s.ikona} />
            </a>
            <a href="https://www.linkedin.com/company/infinitytechgroup/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className={s.ikona} aria-hidden="true" />
            </a>
            <a href="mailto:contact@infinityteam.io" onClick={handleMailto} aria-label="Wyślij email">
              <Mail className={s.ikona} aria-hidden="true" />
            </a>
          </div>
          <p className={s.motto}>
            „{HERO.motto}” <span>{HERO.miejsce}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Statystyki() {
  return (
    <section className={s.statystyki} aria-label="Infinity Tech w liczbach">
      <dl className={s.statyLista}>
        {STATYSTYKI.map((st) => (
          <div key={st.opis} className={s.stat}>
            <dt className={s.statOpis}>{st.opis}</dt>
            <dd className={s.statWartosc}>{st.wartosc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Uslugi() {
  return (
    <section className={s.sekcja} aria-labelledby="uslugi-g">
      <div className={s.naglowekSekcji}>
        <h2 id="uslugi-g" className={s.h2}>
          Co robimy
        </h2>
        <p className={s.opisSekcji}>Agenci głosowi, chatboty i automatyzacja procesów dla firm</p>
      </div>
      <ul className={s.uslugiLista}>
        {USLUGI.map((u) => (
          <li key={u.tytul}>
            <a href={u.href} className={s.usluga}>
              <span className={s.uslugaEtykieta}>
                {u.etykieta}
                {u.plakietka ? <span className={s.nowosc}>{u.plakietka}</span> : null}
              </span>
              <span className={s.uslugaTytul}>{u.tytul}</span>
              <span className={s.uslugaOpis}>{u.opis}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className={s.skroty}>
        <p className={s.skrotyTytul}>Szukasz czegoś konkretnego?</p>
        <ul className={s.pigulki}>
          {SKROTY.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={s.pigulka}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Realizacje() {
  return (
    <section className={s.sekcja} aria-labelledby="realizacje-g">
      <div className={s.naglowekSekcji}>
        <h2 id="realizacje-g" className={s.h2}>
          Co zbudowaliśmy
        </h2>
        <p className={s.opisSekcji}>Dwa własne produkty, wdrożenie u klienta i demo, z którym możesz porozmawiać</p>
      </div>
      <div className={s.moduly}>
        {REALIZACJE.map((r) => (
          <article key={r.tytul} className={s.modul}>
            <p className={s.mono}>{r.sektor}</p>
            <h3 className={s.h3}>{r.tytul}</h3>
            <p className={s.modulOpis}>{r.opis}</p>
            <ul className={s.tagi}>
              {r.tagi.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {r.link ? (
              <a href={r.link} target="_blank" rel="noopener noreferrer" className={s.linkAkcent}>
                {r.linkEtykieta}
              </a>
            ) : null}
          </article>
        ))}
      </div>
      <p className={s.przypis}>Część wdrożeń realizujemy pod NDA. O szczegółach chętnie opowiemy na rozmowie.</p>
    </section>
  );
}

function ONas() {
  return (
    <>
      <section className={s.sekcja} aria-labelledby="dlaczego-g">
        <div className={s.naglowekSekcji}>
          <h2 id="dlaczego-g" className={s.h2}>
            Dlaczego my?
          </h2>
          <p className={s.opisSekcji}>Sześć rzeczy, które odróżniają nas od agencji obok</p>
        </div>
        <div className={s.wyrozniki}>
          {WYROZNIKI.map((w) => (
            <div key={w.tytul} className={s.wyroznik}>
              <h3 className={s.h3}>{w.tytul}</h3>
              <p>{w.tresc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.pas} aria-labelledby="kiedy-nie-g">
        <div className={s.pasWnetrze}>
          <h2 id="kiedy-nie-g" className={s.h2Pas}>
            Kiedy mówimy, żeby tego nie robić
          </h2>
          <div className={s.pasTekst}>
            {KIEDY_NIE.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stos() {
  const tasma = [...KANALY, ...KANALY];
  return (
    <section className={s.sekcja} aria-labelledby="stos-g">
      <div className={s.dwieKolumny}>
        <div>
          <h2 id="stos-g" className={s.h2}>
            OpenClaw, ElevenLabs i 23+ kanałów komunikacji
          </h2>
          <p className={s.opisSekcji}>Nic z tego nie jest nasze. Nasza jest robota, żeby to zagrało razem</p>
        </div>
        <dl className={s.spec}>
          {STOS.map((t) => (
            <div key={t.nazwa} className={s.specWiersz}>
              <dt>{t.nazwa}</dt>
              <dd>{t.rola}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={s.kanaly}>
        <h3 className={s.h3}>23+ kanałów komunikacji</h3>
        <p className={s.modulOpis}>Twój agent AI działa tam, gdzie Ty i Twoi klienci</p>
        <ul className={s.kanalyLista} aria-label="Przykładowe kanały">
          {KANALY.map((k) => (
            <li key={k.name} className={s.srOnly}>
              {k.name}
            </li>
          ))}
        </ul>
        <div className={s.tasma} aria-hidden="true">
          <div className={s.tasmaTor}>
            {tasma.map((k, i) => (
              <span key={i} className={s.kanal}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d={k.path} />
                </svg>
                {k.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function OpenClaw({ ograniczony }: { ograniczony: boolean }) {
  const [aktywny, setAktywny] = useState(0);
  const [wstrzymany, setWstrzymany] = useState(false);

  useEffect(() => {
    if (ograniczony || wstrzymany) return;
    const t = setInterval(() => setAktywny((p) => (p + 1) % CYTATY.length), 6000);
    return () => clearInterval(t);
  }, [ograniczony, wstrzymany]);

  const c = CYTATY[aktywny];
  const inicjaly = c.autor.split(' ').map((w) => w[0]).join('').slice(0, 2);

  return (
    <section className={s.sekcja} aria-labelledby="openclaw-g">
      <div className={s.naglowekSekcji}>
        <h2 id="openclaw-g" className={s.h2}>
          Stoimy na cudzej robocie i mówimy o tym wprost
        </h2>
        <p className={s.opisSekcji}>Jedna z tych technologii to OpenClaw. Od weekendowego projektu do #1 na GitHubie w 60 dni</p>
      </div>

      <dl className={s.liczby}>
        {OPENCLAW_LICZBY.map((l) => (
          <div key={l.opis} className={s.liczba}>
            <dt className={s.mono}>{l.opis}</dt>
            <dd>{l.wartosc}</dd>
          </div>
        ))}
      </dl>

      <div
        className={s.cytat}
        onMouseEnter={() => setWstrzymany(true)}
        onMouseLeave={() => setWstrzymany(false)}
        onFocus={() => setWstrzymany(true)}
        onBlur={() => setWstrzymany(false)}
      >
        <figure key={aktywny} className={s.cytatTresc} aria-live="polite">
          <blockquote>
            <p>„{c.cytat}”</p>
          </blockquote>
          <figcaption className={s.cytatAutor}>
            {AWATARY[c.autor] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={AWATARY[c.autor]} alt="" width={44} height={44} className={s.awatar} />
            ) : (
              <span className={s.awatarInicjaly} aria-hidden="true">
                {inicjaly}
              </span>
            )}
            <span>
              <strong>{c.autor}</strong>
              <span className={s.mono}>{c.rola}</span>
            </span>
          </figcaption>
        </figure>
        <div className={s.kropki}>
          {CYTATY.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setAktywny(i)}
              aria-label={`Pokaż cytat ${i + 1} z ${CYTATY.length}`}
              aria-current={aktywny === i ? 'true' : undefined}
              className={s.kropka}
            />
          ))}
        </div>
      </div>

      <p className={s.przypis}>
        Budujemy na OpenClaw, ale nie jesteśmy jego oficjalnym partnerem i nie mamy z tym projektem żadnej umowy. Używamy go
        obok ElevenLabs i modeli językowych, bo jest otwarty i kod zostaje po stronie klienta. Dobieramy technologię do
        zadania, nie odwrotnie.
      </p>
    </section>
  );
}

function Silnik({ ograniczony }: { ograniczony: boolean }) {
  return (
    <section className={s.silnik} aria-labelledby="silnik-g">
      <Wezel ograniczony={ograniczony} className={s.silnikWezel} linie={0xf7f1ea} linieKrycie={0.16} punkty={0xf37e1c} />
      <div className={s.silnikWnetrze}>
        <div>
          <ul className={s.plakietki}>
            <li>Nasz silnik AI</li>
          </ul>
          <h2 id="silnik-g" className={s.h2Gradient}>
            Jak działają nasi agenci
          </h2>
          <p className={s.opisSekcji}>
            Pod spodem siedzą model językowy, silnik głosowy i otwarty framework agentowy. Nasza robota polega na tym, żeby
            to trzymało się kupy: agent ma pamiętać kontekst rozmowy, sięgać do Twoich danych i wiedzieć, kiedy przestać
            i oddać sprawę człowiekowi.
          </p>
          <ul className={s.cechy}>
            {SILNIK_CECHY.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className={s.terminal}>
          <p className={s.terminalPasek}>ai-agent.ts · demo</p>
          <div className={s.terminalTresc}>
            {TERMINAL_START.map((l) => (
              <p key={l}>
                <span className={s.zacheta}>▸</span> {l} <span className={s.ok}>✓</span>
              </p>
            ))}
            <div className={s.terminalRozmowa}>
              <p className={s.terminalNaglowek}>Przebieg rozmowy · demo PKS Gryfice</p>
              {TERMINAL_ROZMOWA.map((r, i) => (
                <p key={i} className={r.przygaszony ? s.przygaszony : undefined}>
                  <span className={s.kto}>{r.kto} ›</span> {r.tekst}
                </p>
              ))}
            </div>
            <p className={s.terminalStan}>
              <span className={s.dioda} aria-hidden="true" /> Demo jest publiczne. Sprawdź sam
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roi() {
  const [pracownicy, setPracownicy] = useState(50);
  const godzin = Math.round(pracownicy * 176 * 0.005);
  const zl = Math.round(pracownicy * 8000 * 0.005 * 12);
  const fmt = (n: number) => n.toLocaleString('pl-PL');

  return (
    <section className={s.sekcja} aria-labelledby="roi-g">
      <div className={s.roi}>
        <div>
          <h2 id="roi-g" className={s.h2}>
            Ile może zaoszczędzić Twoja firma?
          </h2>
          <p className={s.opisSekcji}>Przesuń suwak i zobacz zgrubny szacunek dla planu Standard</p>
          <label className={s.suwakEtykieta} htmlFor="pracownicy-g">
            <span>Liczba pracowników</span>
            <output htmlFor="pracownicy-g" className={s.monoJasne}>
              {pracownicy}
            </output>
          </label>
          <input
            id="pracownicy-g"
            type="range"
            min={5}
            max={500}
            step={5}
            value={pracownicy}
            onChange={(e) => setPracownicy(Number(e.target.value))}
            className={s.suwak}
          />
          <p className={s.przypisMaly}>
            To założenie, nie obietnica. Suwak liczy 0,5% czasu pracy odzyskane w planie Standard, przy 176 godzinach
            miesięcznie i 8 000 zł kosztu pracownika. Twoje liczby będą inne i poznamy je dopiero po audycie procesu.
          </p>
        </div>
        <div>
          <dl className={s.wyniki}>
            <div>
              <dt>odzyskanych godzin miesięcznie</dt>
              <dd>{fmt(godzin)} h</dd>
            </div>
            <div>
              <dt>wartość odzyskanego czasu rocznie</dt>
              <dd className={s.akcent}>{fmt(zl)} zł</dd>
            </div>
          </dl>
          <a href="/kalkulator" className={s.przyciskJasny}>
            Oblicz pełne ROI dla swojej firmy
          </a>
        </div>
      </div>
    </section>
  );
}

function Wspolpraca() {
  return (
    <section className={s.sekcja} aria-labelledby="wspolpraca-g">
      <div className={s.naglowekSekcji}>
        <h2 id="wspolpraca-g" className={s.h2}>
          Jak wygląda współpraca
        </h2>
        <p className={s.opisSekcji}>Od pierwszej rozmowy do działającego agenta, bez niespodzianek</p>
      </div>
      <ol className={s.kroki}>
        {KROKI.map((k, i) => (
          <li key={k.nazwa} className={s.krok}>
            <div className={s.krokBok}>
              <span className={s.krokNumer} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={s.mono}>{k.czas}</span>
            </div>
            <div>
              <h3 className={s.h3}>{k.nazwa}</h3>
              <p className={s.krokCo}>{k.co}</p>
              <p className={s.krokDostajesz}>
                <strong>Dostajesz: </strong>
                {k.dostajesz}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Kontakt() {
  // firma_www to pole-pułapka, jak na stronie głównej: wypełnia je tylko automat.
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', firma_www: '' });
  const [zgoda, setZgoda] = useState(false);
  const [stan, setStan] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [blad, setBlad] = useState<string | null>(null);

  const wyslij = async (e: React.FormEvent) => {
    e.preventDefault();
    if (stan === 'submitting') return;
    setStan('submitting');
    setBlad(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, zgoda }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Nie udało się wysłać wiadomości');
      }
      setStan('done');
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Spróbuj ponownie');
      setStan('error');
    }
  };

  const zajety = stan === 'submitting';

  return (
    <section className={s.kontakt} aria-labelledby="kontakt-g">
      <div className={s.kontaktGora}>
        <h2 id="kontakt-g" className={s.h2Duzy}>
          Wdrożenie AI w Twojej firmie zaczyna się od rozmowy
        </h2>
        <p className={s.opisSekcji}>Napisz, co u Was zżera najwięcej czasu. Pierwsza rozmowa trwa 45 minut i nic nie kosztuje</p>
      </div>

      <div className={s.kontaktSiatka}>
        <div className={s.formularzRamka}>
          <h3 className={s.ramkaTytul}>Napisz do nas</h3>
          {stan === 'done' ? (
            <div className={s.wyslano} role="status">
              <p className={s.h3}>Wiadomość wysłana!</p>
              <p>Odezwiemy się najszybciej jak to możliwe. Sprawdź też skrzynkę email, bo wysłaliśmy potwierdzenie.</p>
            </div>
          ) : (
            <form className={s.formularz} onSubmit={wyslij}>
              <div aria-hidden="true" className={s.pulapka}>
                <label htmlFor="firma_www_g">Nie wypełniaj tego pola</label>
                <input
                  id="firma_www_g"
                  name="firma_www"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.firma_www}
                  onChange={(e) => setForm({ ...form, firma_www: e.target.value })}
                />
              </div>
              <label className={s.pole}>
                <span>Imię i nazwisko</span>
                <input type="text" required disabled={zajety} value={form.name} maxLength={100} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className={s.pole}>
                <span>Email</span>
                <input type="email" required disabled={zajety} value={form.email} maxLength={254} autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className={s.pole}>
                <span>Telefon (opcjonalnie)</span>
                <input type="tel" disabled={zajety} value={form.phone} maxLength={32} autoComplete="tel" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </label>
              <label className={s.pole}>
                <span>Wiadomość</span>
                <textarea required disabled={zajety} value={form.message} rows={4} maxLength={4000} placeholder="Opisz swój projekt..." onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              {stan === 'error' && blad ? (
                <p className={s.bladFormularza} role="alert">
                  {blad}
                </p>
              ) : null}
              <label className={s.zgoda}>
                <input type="checkbox" checked={zgoda} onChange={(e) => setZgoda(e.target.checked)} />
                <span>
                  Wyrażam zgodę na przetwarzanie moich danych osobowych w celu odpowiedzi na zapytanie. Zapoznałem/am się z{' '}
                  <a href="/polityka-prywatnosci">Polityką Prywatności</a> i akceptuję <a href="/regulamin">Regulamin</a>.
                </span>
              </label>
              <button type="submit" className={s.przyciskJasny} disabled={zajety || !zgoda}>
                {zajety ? 'Wysyłanie…' : 'Wyślij wiadomość'}
              </button>
            </form>
          )}

          <dl className={s.daneKontaktowe}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:contact@infinityteam.io" onClick={handleMailto}>
                  contact@infinityteam.io
                </a>
              </dd>
            </div>
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href="tel:+48735170957">+48 735 170 957</a>
              </dd>
            </div>
            <div>
              <dt>Adres</dt>
              <dd>ul. Rynek Solny 1 lok. 6, 22-400 Zamość, woj. lubelskie</dd>
            </div>
          </dl>
          <p className={s.mono}>Połączenie szyfrowane SSL</p>
        </div>

        <div className={s.mapaRamka}>
          <h3 className={s.ramkaTytul}>Gdzie nas znajdziesz</h3>
          <iframe
            src="https://maps.google.com/maps?q=Rynek%20Solny%201,%2022-400%20Zamo%C5%9B%C4%87&z=17&t=m&output=embed"
            className={s.mapa}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokalizacja Infinity Tech"
          />
        </div>
      </div>
    </section>
  );
}

function Pytania() {
  return (
    <section className={s.sekcja} aria-labelledby="faq-g">
      <div className={s.naglowekSekcji}>
        <h2 id="faq-g" className={s.h2}>
          Częste pytania
        </h2>
        <p className={s.opisSekcji}>Także te niewygodne, o które i tak ktoś zapyta na rozmowie</p>
      </div>
      <div className={s.faq}>
        {FAQ.map((p) => (
          <details key={p.pytanie} className={s.faqPozycja}>
            <summary>{p.pytanie}</summary>
            <p>{p.odpowiedz}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function StronaGlowna({ fontClass }: { fontClass: string }) {
  const ograniczony = useOgraniczonyRuch();
  useCiemnyMotyw();

  return (
    <div className={`${s.strona} ${fontClass}`} data-strona-glowna="">
      <svg width="0" height="0" aria-hidden="true" className={s.defs}>
        <filter id="pedzel-g">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.6" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="26" />
        </filter>
      </svg>

      <div className={s.menu}>
        <StaggeredMenu
          isFixed
          position="right"
          items={MENU}
          socialItems={SOCIAL}
          displaySocials
          displayItemNumbering
          menuButtonColor="#f7f1ea"
          openMenuButtonColor="#f7f1ea"
          changeMenuColorOnOpen
          colors={['#140500', '#fd2601', '#f37e1c']}
          logoUrl="/logo.png"
          accentColor="#f37e1c"
        />
      </div>

      <main id="tresc" tabIndex={-1} className={s.main}>
        <div id="start">
          <Hero ograniczony={ograniczony} />
        </div>
        <Statystyki />
        <div id="uslugi">
          <Uslugi />
        </div>
        <div id="realizacje">
          <Realizacje />
        </div>
        <div id="o-nas">
          <ONas />
        </div>
        <Stos />
        <OpenClaw ograniczony={ograniczony} />
        <Silnik ograniczony={ograniczony} />
        <Roi />
        <div id="wspolpraca">
          <Wspolpraca />
        </div>
        <div id="kontakt">
          <Kontakt />
        </div>
        <div id="faq">
          <Pytania />
        </div>
        <Footer />
      </main>

      <ChatWidget />
    </div>
  );
}
