'use client';

import { useState } from 'react';
import { Linkedin, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { handleMailto } from '@/lib/mailto';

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
    <footer className="py-16 text-white" style={{ borderTop: '1px solid var(--border-soft)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-2xl font-bold gradient-text mb-4">Infinity Tech</div>
            <p className="text-[#A8A29C] mb-6">
              Tworzymy przyszłość biznesu z AI. Automatyzujemy, optymalizujemy, transformujemy.
            </p>
            <div className="flex gap-3">
              <a href="https://x.com/InfinityTech_PL" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <XIcon className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/infinitytechgroup/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:contact@infinityteam.io" onClick={handleMailto} aria-label="Wyślij email" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Znacznik nav robi z tego punkt orientacyjny dla czytników ekranu.
              Menu główne jest komponentem klienckim i landmarku nie daje, więc
              bez tego na stronie głównej i kalkulatorze nie było ani jednego. */}
          <nav aria-labelledby="stopka-skroty">
            <h2 id="stopka-skroty" className="font-semibold mb-4 text-white/90">Na skróty</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-[#A8A29C]">
              <a href="/#start" className="hover:text-white transition-colors text-sm">Start</a>
              <a href="/swiat-ai" className="hover:text-white transition-colors text-sm">Świat AI</a>
              <a href="/#o-nas" className="hover:text-white transition-colors text-sm">O nas</a>
              <a href="/case-studies" className="hover:text-white transition-colors text-sm">Realizacje</a>
              <a href="/akademia" className="hover:text-white transition-colors text-sm">Akademia Głosowa</a>
              <a href="/blog" className="hover:text-white transition-colors text-sm">Blog</a>
              <a href="/slownik" className="hover:text-white transition-colors text-sm">Słownik AI</a>
              <a href="/uslugi" className="hover:text-white transition-colors text-sm">Usługi</a>
              <a href="/branze" className="hover:text-white transition-colors text-sm">Branże</a>
              <a href="/uslugi/agent-glosowy-ai" className="hover:text-white transition-colors text-sm">Agent głosowy AI</a>
              <a href="/uslugi/chatbot-ai" className="hover:text-white transition-colors text-sm">Chatbot AI</a>
              <a href="/uslugi/automatyzacja-procesow-ai" className="hover:text-white transition-colors text-sm">Automatyzacja AI</a>
              <a href="/cennik" className="hover:text-white transition-colors text-sm">Cennik</a>
              <a href="/kalkulator" className="hover:text-white transition-colors text-sm">Kalkulator ROI</a>
              <a href="/#faq" className="hover:text-white transition-colors text-sm">FAQ</a>
              <a href="/#kontakt" className="hover:text-white transition-colors text-sm">Kontakt</a>
            </div>
          </nav>

          <nav aria-labelledby="stopka-produkty">
            <h2 id="stopka-produkty" className="font-semibold mb-4 text-white/90">Nasze produkty i projekty</h2>
            <div className="flex flex-col gap-2 text-[#A8A29C]">
              <a href="https://clawlabs.pro" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">ClawLabs: platforma agentów AI</a>
              <a href="https://clawlabs.pro/akademia" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">Darmowy kurs o agentach AI</a>
              <a href="https://superkadrowa.pl" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">Superkadrowa, kadrowa AI</a>
              <a href="https://agripol.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">AgriClaw, cyfrowy agronom</a>
              <a href="https://zlecmi.to" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">Zleć Mi To, zlecenia przez rozmowę z AI</a>
              <a href="https://invopay.pl" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">InvoPay, płacenie faktur z KSeF</a>
              <a href="https://aisoftware.business/pl" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">AI Software, agenci AI dla firm</a>
              <a href="https://www.asystenciglosowi.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">Demo: asystenci głosowi</a>
              <a href="https://pks-gryfice-demo.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-sm">Demo: infolinia przewoźnika</a>
            </div>
          </nav>

          <div>
            <h2 className="font-semibold mb-4">Newsletter</h2>
            <p className="text-[#A8A29C] mb-4">Zapisz się, aby otrzymywać najnowsze informacje o AI.</p>
            {newsletterStep === 'done' ? (
              <div role="status" className="flex items-center gap-2 text-sm text-[#A8A29C]">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Dziękujemy! Odezwiemy się.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter}>
                <div className="flex">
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
                    className="min-w-0 flex-1 px-4 py-3 rounded-l-lg bg-white/5 border border-white/10 text-white outline-none focus:border-[#F37E1C] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    aria-label={newsletterStep === 'submitting' ? 'Zapisywanie do newslettera' : 'Zapisz się do newslettera Infinity Tech'}
                    disabled={newsletterStep === 'submitting' || !newsletterConsent}
                    className="px-4 py-3 bg-[#F37E1C] rounded-r-lg hover:bg-[#FD2601] transition-colors disabled:opacity-60"
                    style={{ color: '#fff' }}
                  >
                    {newsletterStep === 'submitting' ? (
                      <span className="w-5 h-5 rounded-full border-2 animate-spin block" style={{ borderColor: '#fff', borderTopColor: 'transparent' }} />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <label className="flex items-start gap-2 mt-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 accent-[#F37E1C] shrink-0"
                  />
                  <span className="text-xs leading-snug text-[#A8A29C]">
                    Wyrażam zgodę na otrzymywanie informacji handlowych drogą elektroniczną
                    od Infinity Tech. Zapoznałem/am się z{' '}
                    <a href="/polityka-prywatnosci" className="underline hover:text-white">Polityką Prywatności</a>.
                  </span>
                </label>
                {newsletterStep === 'error' && (
                  <p role="alert" className="mt-1 text-xs text-red-400">Spróbuj ponownie.</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left space-y-1">
            <p className="text-[#A8A29C] text-sm">&copy; 2026 Infinity Tech. Wszelkie prawa zastrzeżone.</p>
            <p className="text-[#A8A29C]/70 text-xs">
              KRS <span className="font-mono">0001236454</span>
              <span className="mx-2">·</span>
              NIP <span className="font-mono">9223090619</span>
              <span className="mx-2">·</span>
              REGON <span className="font-mono">544554591</span>
            </p>
          </div>
          <div className="flex gap-6 text-sm text-[#A8A29C]">
            <a href="/polityka-prywatnosci" className="hover:text-white transition-colors">Polityka Prywatności</a>
            <a href="/regulamin" className="hover:text-white transition-colors">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
