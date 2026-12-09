import { Anton, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import StronaGlowna from '@/components/strona-glowna/StronaGlowna';
import { FAQ } from '@/components/strona-glowna/tresc';

const display = Anton({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--font-sg-display', display: 'swap' });
const tekst = Space_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-sg-tekst', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-sg-mono', display: 'swap' });

export default function LandingPage() {
  return (
    <>
      <StronaGlowna fontClass={`${display.variable} ${tekst.variable} ${mono.variable}`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map((item) => ({
              '@type': 'Question',
              name: item.pytanie,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.odpowiedz,
              },
            })),
          }),
        }}
      />
    </>
  );
}
