// src/components/AiNewsPage.tsx
'use client';

import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Mail, Linkedin, Pause, Play } from 'lucide-react';

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
import { NaglowekStrony, style } from '@/components/wspolne';
import n from './AiNewsPage.module.css';
import type { NewsItem } from '@/lib/newsCache';

function handleMailto(e: React.MouseEvent) {
  e.preventDefault();
  const email = 'contact@infinityteam.io';
  window.open(`mailto:${email}`, '_self');
  setTimeout(() => {
    if (!document.hidden) {
      navigator.clipboard.writeText(email).then(() => {
        alert(`Adres email skopiowany do schowka: ${email}`);
      }).catch(() => {
        prompt('Skopiuj adres email:', email);
      });
    }
  }, 500);
}

const SOURCE_LABELS = {
  TechCrunch: 'TechCrunch',
  TheVerge: 'The Verge',
  Wired: 'Wired',
  DevTo: 'Dev.to',
  Guardian: 'Guardian',
  Arxiv: 'Arxiv',
} as const;

function zrodlo(source: string): string {
  return (SOURCE_LABELS as Record<string, string>)[source] ?? 'News';
}

function dataNewsa(publishedAt: string, month: 'long' | 'short' = 'short') {
  return new Date(publishedAt).toLocaleDateString('pl-PL', {
    timeZone: 'Europe/Warsaw', day: 'numeric', month, year: 'numeric',
  });
}

const AI_PLACEHOLDERS = [
  '/images/ai-placeholder-neural.svg',
  '/images/ai-placeholder-chip.svg',
  '/images/ai-placeholder-data.svg',
  '/images/ai-placeholder-quantum.svg',
];

function getPlaceholder(title: string): string {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = ((hash << 5) - hash + title.charCodeAt(i)) | 0;
  }
  return AI_PLACEHOLDERS[Math.abs(hash) % AI_PLACEHOLDERS.length];
}

type SourceFilter = 'Wszystkie' | 'TechCrunch' | 'TheVerge' | 'Wired' | 'DevTo' | 'Guardian' | 'Arxiv';
const FILTERS: SourceFilter[] = ['Wszystkie', 'TechCrunch', 'TheVerge', 'Wired', 'DevTo', 'Guardian', 'Arxiv'];

const INITIAL_COUNT = 12;
const HERO_INTERVAL_MS = 8000;
const PAGE_TITLE = 'Świat AI';

interface AiNewsPageProps {
  initialNews: NewsItem[];
}

export default function AiNewsPage({ initialNews }: AiNewsPageProps) {
  const [news] = useState<NewsItem[]>(initialNews);
  const [activeFilter, setActiveFilter] = useState<SourceFilter>('Wszystkie');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [rotating, setRotating] = useState(true);
  const heroCount = Math.min(news.length, 5);
  const dots = React.useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setRotating(false);
  }, []);

  useEffect(() => {
    if (!rotating || heroCount < 2) return;
    const timer = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % heroCount);
    }, HERO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [rotating, heroCount]);

  function handleDotKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index + heroCount - 1) % heroCount; break;
      case 'ArrowRight': next = (index + 1) % heroCount; break;
      case 'Home': next = 0; break;
      case 'End': next = heroCount - 1; break;
      default: return;
    }
    event.preventDefault();
    setHeroIndex(next);
    dots.current[next]?.focus();
  }

  // Filter + search
  const filtered = news.filter(item => {
    const matchesSource = activeFilter === 'Wszystkie' || item.source === activeFilter;
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSource && matchesSearch;
  });

  const heroItem = news[heroIndex] ?? news[0];
  const gridItems = filtered.filter(item => item !== heroItem);
  const visibleItems = showAll ? gridItems : gridItems.slice(0, INITIAL_COUNT);
  const hasMore = gridItems.length > INITIAL_COUNT && !showAll;

  // Top 3 for sidebar (first 3 from HackerNews — community-ranked)
  const popularItems = news.slice(0, 5);

  // Newsletter submit
  const [email, setEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const handleNewsletter = useCallback(async () => {
    if (!email || !/^\S+@\S+\.\S+$/.test(email) || !newsletterConsent) return;
    setEmailStatus('sending');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'swiat-ai-newsletter', zgoda: newsletterConsent }),
      });
      setEmailStatus(res.ok ? 'sent' : 'error');
    } catch { setEmailStatus('error'); }
  }, [email, newsletterConsent]);

  if (!news.length) {
    return (
      <NaglowekStrony tytul={PAGE_TITLE} lead="Brak newsów do wyświetlenia. Spróbuj ponownie później." />
    );
  }

  return (
    <>
      <NaglowekStrony tytul={PAGE_TITLE} lead="Najnowsze wiadomości ze świata sztucznej inteligencji">
        <ul className={style.punkty}>
          <li>Automatyczne newsy z TechCrunch, The Verge, Wired i więcej</li>
          <li>Codziennie świeże treści, przetłumaczone na polski</li>
          <li>{Object.values(SOURCE_LABELS).join(' · ')}</li>
        </ul>
      </NaglowekStrony>

      {/* WYRÓŻNIONE */}
      {heroItem && (
        <div className={n.obszar}>
          <div className={n.wyrozniona}>
            <div className={n.glowna}>
              <a
                href={heroItem.url}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={() => setRotating(false)}
                className={n.glownaLink}
              >
                <p className={`${style.mono} ${n.meta}`}>
                  <span>{zrodlo(heroItem.source)}</span>
                  <span>{dataNewsa(heroItem.publishedAt, 'long')}</span>
                </p>
                <h2>{heroItem.title}</h2>
                <p>{heroItem.excerpt}</p>
                <span className={style.dalej}>Czytaj oryginał</span>
              </a>
              {heroCount > 1 && (
                <div role="group" aria-label="Wyróżnione wiadomości" className={n.sterowanie}>
                  <button
                    type="button"
                    aria-label={rotating ? 'Wstrzymaj zmianę wiadomości' : 'Wznów zmianę wiadomości'}
                    onClick={() => setRotating(value => !value)}
                  >
                    {rotating ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
                  </button>
                  {news.slice(0, heroCount).map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      ref={node => { dots.current[i] = node; }}
                      aria-label={`Pokaż wiadomość ${i + 1} z ${heroCount} – ${item.title}`}
                      aria-pressed={i === heroIndex}
                      onFocus={() => setRotating(false)}
                      onKeyDown={event => handleDotKey(event, i)}
                      onClick={() => { setRotating(false); setHeroIndex(i); }}
                    >
                      <span className={n.kropka} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dwie mniejsze, ukryte na telefonie */}
            <div className={n.poboczna}>
              {news.slice(1, 3).filter(item => item !== heroItem).concat(news.slice(3)).slice(0, 2).map(item => (
                <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer">
                  <p className={`${style.mono} ${n.meta}`}>
                    <span>{zrodlo(item.source)}</span>
                    <span>{dataNewsa(item.publishedAt)}</span>
                  </p>
                  <h3 className={n.tytul}>{item.title}</h3>
                  <p className={n.zajawka}>{item.excerpt}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SZUKANIE I FILTRY */}
      <div className={`${n.obszar} ${n.narzedzia}`}>
        <div>
          <label htmlFor="news-search" className="sr-only">Szukaj wiadomości ze świata AI</label>
          <input
            id="news-search"
            type="search"
            placeholder="Szukaj newsów..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className={n.pole}
          />
        </div>
        <div className={n.filtry}>
          {FILTERS.map(filter => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === 'Wszystkie' ? 'Wszystkie' : zrodlo(filter)}
            </button>
          ))}
        </div>
      </div>

      {/* LISTA I KOLUMNA BOCZNA */}
      <div className={`${n.obszar} ${n.uklad}`}>
        <div>
          <h2 className={style.h2Wiersz}>
            {activeFilter === 'Wszystkie' ? 'Wszystkie newsy' : zrodlo(activeFilter)}
            <span className={`${style.mono} ${n.licznik}`}>({filtered.length})</span>
          </h2>

          {visibleItems.length > 0 ? (
            <>
              <div className={n.siatka}>
                {visibleItems.map(item => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={n.karta}
                  >
                    <img
                      src={item.image || getPlaceholder(item.title)}
                      alt={item.title}
                      loading="lazy"
                      className={item.image ? undefined : n.zastepcza}
                    />
                    <div className={n.kartaTresc}>
                      <p className={`${style.mono} ${n.meta}`}>
                        <span>{zrodlo(item.source)}</span>
                        <span>{dataNewsa(item.publishedAt)}</span>
                      </p>
                      <h3 className={n.tytul}>{item.title}</h3>
                      <p className={n.zajawka}>{item.excerpt}</p>
                    </div>
                  </a>
                ))}
              </div>

              {hasMore && (
                <div className={n.wiecej}>
                  <button type="button" onClick={() => setShowAll(true)} className={style.przyciskObrys}>
                    Pokaż więcej newsów
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className={n.pusto}>
              <p role="status">Nie znaleziono newsów spełniających kryteria.</p>
              <button
                type="button"
                onClick={() => { setActiveFilter('Wszystkie'); setSearchQuery(''); }}
                className={style.odnosnik}
              >
                Wyczyść filtry
              </button>
            </div>
          )}
        </div>

        <div className={n.bok}>
          <div className={n.popularne}>
            <h3 className={style.h3}>Popularne</h3>
            {popularItems.map(item => (
              <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer">
                <h4>{item.title}</h4>
                <span className={style.mono}>{zrodlo(item.source)}</span>
              </a>
            ))}
          </div>

          <div>
            <h3 className={style.h3}>Newsletter</h3>
            <p>Bądź na bieżąco z nowinkami AI. Zero spamu.</p>
            {emailStatus === 'sent' ? (
              <p role="status">Zapisano! Sprawdź email.</p>
            ) : (
              <div className={n.newsletter}>
                <label htmlFor="news-newsletter-email" className="sr-only">Adres e-mail do newslettera Świat AI</label>
                <input
                  id="news-newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Twój adres email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={n.pole}
                />
                <label className={n.zgoda}>
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={e => setNewsletterConsent(e.target.checked)}
                  />
                  <span>
                    Wyrażam zgodę na otrzymywanie informacji handlowych drogą elektroniczną od Infinity Tech. Zapoznałem/am się z{' '}
                    <a href="/polityka-prywatnosci" className={style.odnosnik}>Polityką Prywatności</a>.
                  </span>
                </label>
                <button
                  type="button"
                  aria-label={emailStatus === 'sending' ? 'Wysyłanie zgłoszenia' : 'Zapisz się do newslettera Świat AI'}
                  onClick={handleNewsletter}
                  disabled={emailStatus === 'sending' || !newsletterConsent}
                  className={style.przyciskJasny}
                >
                  {emailStatus === 'sending' ? 'Wysyłanie...' : 'Zapisz się'}
                </button>
                {emailStatus === 'error' && <p role="alert">Błąd. Spróbuj ponownie.</p>}
              </div>
            )}
          </div>

          <div>
            <h3 className={style.h3}>Bądźmy w kontakcie</h3>
            <p>Obserwuj nas lub napisz</p>
            <div className={n.kontakt}>
              <a aria-label="Infinity Tech na LinkedIn" href="https://www.linkedin.com/company/infinitytechgroup/?viewAsMember=true" target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} aria-hidden />
              </a>
              <a aria-label="Infinity Tech na X" href="https://x.com/InfinityTech_PL" target="_blank" rel="noopener noreferrer">
                <XIcon className="w-4 h-4" />
              </a>
              <a aria-label="Napisz e-mail do Infinity Tech" href="mailto:contact@infinityteam.io" onClick={handleMailto}>
                <Mail size={18} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
