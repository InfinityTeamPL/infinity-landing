import { MetadataRoute } from 'next';
import { LESSONS } from '@/lib/akademia';

/* Daty publikacji/aktualizacji są STAŁE, nie new Date().
   Przy `new Date()` każdy deploy zgłaszałby Google, że zmieniły się wszystkie
   strony naraz — sygnał, któremu wyszukiwarka szybko przestaje ufać.
   Zmieniając treść strony, zaktualizuj tu jej datę ręcznie. */
const base = 'https://www.infinityteam.io';

// Data ostatniej dużej przebudowy serwisu
const REBUILD = '2026-07-25';

type Entry = {
  path: string;
  lastModified: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
};

const ENTRIES: Entry[] = [
  { path: '', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 1 },

  // Usługi
  { path: '/uslugi', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/uslugi/agent-glosowy-ai', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/uslugi/chatbot-ai', lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/uslugi/automatyzacja-procesow-ai', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/uslugi/automatyzacja-hr', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.8 },
  { path: '/uslugi/automatyzacja-obslugi-klienta', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },

  // Branże
  { path: '/branze', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/branze/voicebot-dla-przychodni', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/ai-w-rekrutacji', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-transportu', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/program-dla-przewoznikow-autobusowych', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-salonow', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/ai-dla-administracji', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-wodociagow', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/chatbot-dla-sklepu-internetowego', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-gastronomii', lastModified: '2026-07-26', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/ai-dla-kancelarii', lastModified: '2026-07-26', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-nieruchomosci', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/branze/voicebot-dla-hotelu', lastModified: '2026-07-28', changeFrequency: 'monthly', priority: 0.8 },

  // Decyzyjne
  { path: '/cennik', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/kalkulator-kosztu-voicebota', lastModified: '2026-12-11', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/kalkulator', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.8 },
  { path: '/case-studies', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.7 },

  // Treści
  { path: '/szkolenia', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/akademia', lastModified: '2026-12-23', changeFrequency: 'weekly', priority: 0.85 },
  ...LESSONS.map((l) => ({
    path: `/akademia/${l.slug}`,
    lastModified: l.updated ?? (l.slug === 'scenariusz-administracja' ? '2026-12-11' : '2026-07-27'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })),
  { path: '/slownik', lastModified: REBUILD, changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/blog/porownanie-voicebotow', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/agent-ai-a-chatbot', lastModified: '2026-07-25', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/ile-kosztuje-chatbot-ai', lastModified: '2026-12-24', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/jak-wdrozyc-ai-w-firmie', lastModified: '2026-07-25', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/ile-kosztuje-voicebot', lastModified: '2026-12-25', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/voicebot-czy-chatbot', lastModified: '2026-12-24', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/voicebot-a-ivr', lastModified: '2026-07-26', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/blog/agent-ai-czy-nowy-pracownik', lastModified: '2026-07-26', changeFrequency: 'yearly', priority: 0.6 },
  // Termin z art. 50 AI Act (2.08.2026) sprawia, że ten wpis jest chodliwy TERAZ, stąd wyższy priorytet
  { path: '/blog/ai-act-chatboty-obowiazki', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog/rodo-a-chatbot-i-voicebot', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
  // Grudzień 2026: trendy AI w Polsce i zapytania z GSC bez dedykowanej strony
  { path: '/blog/ai-w-polskich-firmach-2026', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ksef-a-automatyzacja-faktur-ai', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/bielik-i-pllum-polskie-modele-jezykowe', lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/ile-trwa-wdrozenie-agenta-ai', lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.7 },
  // /agents celowo pominięte — 301 na /uslugi (patrz next.config.js)

  // Feed newsowy — jedyna strona, która faktycznie zmienia się codziennie (ISR co 2h)
  { path: '/swiat-ai', lastModified: REBUILD, changeFrequency: 'daily', priority: 0.9 },

  // Formalne
  { path: '/polityka-prywatnosci', lastModified: REBUILD, changeFrequency: 'yearly', priority: 0.3 },
  { path: '/regulamin', lastModified: REBUILD, changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.map((e) => ({
    url: `${base}${e.path}`,
    lastModified: new Date(`${e.lastModified}T00:00:00Z`),
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
