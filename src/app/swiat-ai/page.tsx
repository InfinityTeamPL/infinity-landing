import { Metadata } from 'next';
import Okruszki from '@/components/Okruszki';
import Footer from '@/components/Footer';
import dynamic from 'next/dynamic';
import AiNewsPage from '@/components/AiNewsPage';
import { getNewsWithCache } from '@/lib/newsCache';

// Tło: siatka CSS jak w reszcie serwisu (zamiast shadera WebGL — patrz /regulamin)
const Background3D = dynamic(() => import('@/components/Background3D'), { ssr: false });

export const revalidate = 7200; // ISR: rebuild every 2h in background

export const metadata: Metadata = {
  title: 'Świat AI: wiadomości o sztucznej inteligencji po polsku',
  description: 'Najnowsze wiadomości ze świata sztucznej inteligencji, tłumaczone na polski. Codziennie odświeżany feed z HackerNews, Dev.to, The Guardian i Arxiv.',
  alternates: { canonical: '/swiat-ai' },
  openGraph: {
    url: '/swiat-ai',
    title: 'Świat AI | Infinity Tech',
    description: 'Najnowsze wiadomości ze świata AI, aktualizowane automatycznie, po polsku.',
    type: 'website',
    images: [{ url: 'https://www.infinityteam.io/og.png', width: 1200, height: 630 }],
  },
};

export default async function SwiatAiPage() {
  const news = await getNewsWithCache();

  return (
    <div className="min-h-screen relative" style={{ background: 'var(--bg-page)', color: 'var(--fg)' }}>
      <Okruszki nazwa="Świat AI" sciezka="/swiat-ai" />
      <Background3D />

      {/* AI News Content — pre-rendered with data */}
      <main id="tresc" tabIndex={-1} className="relative z-10">
        <AiNewsPage initialNews={news} />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
