import { Metadata } from 'next';
import Okruszki from '@/components/Okruszki';
import { Podstrona } from '@/components/wspolne';
import AiNewsPage from '@/components/AiNewsPage';
import { getNewsWithCache } from '@/lib/newsCache';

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
    <>
      <Okruszki nazwa="Świat AI" sciezka="/swiat-ai" />
      <Podstrona tutaj="Świat AI">
        <AiNewsPage initialNews={news} />
      </Podstrona>
    </>
  );
}
