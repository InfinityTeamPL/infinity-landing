// Fonty marki, wspólne dla strony głównej i podstron. Jedna definicja,
// żeby next/font nie pobierał tych samych krojów dwa razy.
import { Anton, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

export const fontDisplay = Anton({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--font-sg-display', display: 'swap' });
export const fontTekst = Space_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-sg-tekst', display: 'swap' });
export const fontMono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-sg-mono', display: 'swap' });

export const fontyMarki = `${fontDisplay.variable} ${fontTekst.variable} ${fontMono.variable}`;
