import StronaGlowna from '@/components/strona-glowna/StronaGlowna';
import { FAQ } from '@/components/strona-glowna/tresc';
import { fontyMarki } from './fonty';


export default function LandingPage() {
  return (
    <>
      <StronaGlowna fontClass={fontyMarki} />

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
