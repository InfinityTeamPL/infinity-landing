'use client';

import { useState } from 'react';
import { Linkedin, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { handleMailto } from '@/lib/mailto';
import s from './wspolne/wspolne.module.css';

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStep, setNewsletterStep] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !/^\S+@\S+\.\S+$/.test(email) || !newsletterConsent) return;
    setNewsletterStep('submitting');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'Newsletter', zgoda: newsletterConsent }),
      });
      if (!res.ok) throw new Error();
      setNewsletterStep('done');
    } catch {
      setNewsletterStep('error');
    }
  };

  return (
    <footer className={`${s.stopka} print:hidden`}>
      <div className={s.stopkaWnetrze}>
        <div className={s.stopkaSiatka}>
          <div>
            <div className={s.stopkaMarka}>Infinity Tech</div>
            <p className={s.stopkaTekst}>
              Tworzymy przyszłość biznesu z AI. Automatyzujemy, optymalizujemy, transformujemy.
            </p>
            <div className={s.stopkaSpolecznosci}>
              <a href="https://x.com/InfinityTech_PL" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <XIcon className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/infinitytechgroup/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:contact@infinityteam.io" onClick={handleMailto} aria-label="Wyślij email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Znacznik nav robi z tego punkt orientacyjny dla czytników ekranu.
              Menu główne jest komponentem klienckim i landmarku nie daje, więc
              bez tego na stronie głównej i kalkulatorze nie było ani jednego. */}
          <nav aria-labelledby="stopka-skroty">
            <h2 id="stopka-skroty" className={s.stopkaTytul}>Na skróty</h2>
            <div className={s.stopkaLinkiDwie}>
              <a href="/#start">Start</a>
              <a href="/swiat-ai">Świat AI</a>
              <a href="/#o-nas">O nas</a>
              <a href="/case-studies">Realizacje</a>
              <a href="/akademia">Akademia AI</a>
              <a href="/szkolenia">Szkolenia AI</a>
              <a href="/blog">Blog</a>
              <a href="/slownik">Słownik AI</a>
              <a href="/uslugi">Usługi</a>
              <a href="/branze">Branże</a>
              <a href="/uslugi/agent-glosowy-ai">Agent głosowy AI</a>
              <a href="/uslugi/chatbot-ai">Chatbot AI</a>
              <a href="/uslugi/automatyzacja-procesow-ai">Automatyzacja AI</a>
              <a href="/cennik">Cennik</a>
              <a href="/kalkulator">Kalkulator ROI</a>
              <a href="/#faq">FAQ</a>
              <a href="/#kontakt">Kontakt</a>
            </div>
          </nav>

          <nav aria-labelledby="stopka-produkty">
            <h2 id="stopka-produkty" className={s.stopkaTytul}>Nasze produkty i projekty</h2>
            <div className={s.stopkaLinki}>
              <a href="https://clawlabs.pro" target="_blank" rel="noopener noreferrer">ClawLabs: platforma agentów AI</a>
              <a href="https://clawlabs.pro/akademia" target="_blank" rel="noopener noreferrer">Darmowy kurs o agentach AI</a>
              <a href="https://superkadrowa.pl" target="_blank" rel="noopener noreferrer">Superkadrowa, kadrowa AI</a>
              <a href="https://agripol.xyz" target="_blank" rel="noopener noreferrer">AgriClaw, cyfrowy agronom</a>
              <a href="https://zlecmi.to" target="_blank" rel="noopener noreferrer">Zleć Mi To, zlecenia przez rozmowę z AI</a>
              <a href="https://invopay.pl" target="_blank" rel="noopener noreferrer">InvoPay, płacenie faktur z KSeF</a>
              <a href="https://aisoftware.business/pl" target="_blank" rel="noopener noreferrer">AI Software</a>
              <a href="https://www.asystenciglosowi.xyz" target="_blank" rel="noopener noreferrer">Demo: asystenci głosowi</a>
              <a href="https://pks-gryfice-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Demo: infolinia przewoźnika</a>
            </div>
          </nav>

          <div>
            <h2 className={s.stopkaTytul}>Newsletter</h2>
            <p className={s.stopkaTekst}>Zapisz się, aby otrzymywać najnowsze informacje o AI.</p>
            {newsletterStep === 'done' ? (
              <div role="status" className={s.stopkaStatus}>
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Dziękujemy! Odezwiemy się.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter}>
                <div className={s.newsletter}>
                  <label htmlFor="footer-newsletter-email" className="sr-only">Adres e-mail do newslettera Infinity Tech</label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={newsletterStep === 'submitting'}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Twój email"
                  />
                  <button
                    type="submit"
                    aria-label={newsletterStep === 'submitting' ? 'Zapisywanie do newslettera' : 'Zapisz się do newslettera Infinity Tech'}
                    disabled={newsletterStep === 'submitting' || !newsletterConsent}
                  >
                    {newsletterStep === 'submitting' ? (
                      <span className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin block" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <label className={s.newsletterZgoda}>
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                  />
                  <span>
                    Wyrażam zgodę na otrzymywanie informacji handlowych drogą elektroniczną
                    od Infinity Tech. Zapoznałem/am się z{' '}
                    <a href="/polityka-prywatnosci">Polityką Prywatności</a>.
                  </span>
                </label>
                {newsletterStep === 'error' && (
                  <p role="alert" className={s.stopkaStatus}>Spróbuj ponownie.</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className={s.stopkaDol}>
          <div>
            <p>&copy; 2026 Infinity Tech. Wszelkie prawa zastrzeżone.</p>
            <p className={s.stopkaRejestr}>
              KRS <span>0001236454</span>
              <span className="mx-2">·</span>
              NIP <span>9223090619</span>
              <span className="mx-2">·</span>
              REGON <span>544554591</span>
            </p>
          </div>
          <div className={s.stopkaPrawne}>
            <a href="/polityka-prywatnosci">Polityka Prywatności</a>
            <a href="/regulamin">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
