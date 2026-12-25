import { createHash } from 'node:crypto';
import { getCache } from '@vercel/functions';
import { checkBotId } from 'botid/server';

/**
 * Ochrona płatnych zapytań do modeli. Gdy coś nie przejdzie, Ada nie znika:
 * odpowiada według scenariusza, który nic nie kosztuje i dalej zbiera zapytania.
 *
 * Licznik dobowy leży w Runtime Cache, wspólnym dla kopii funkcji w regionie.
 * Zapis nie jest niepodzielny, a wpis może zniknąć przed czasem, więc przy dużym
 * równoległym ruchu limit przepuści trochę więcej. Ostateczną granicą wydatków
 * jest limit miesięczny ustawiony u dostawcy modelu.
 */
const DOBA = 86_400;
const NA_ADRES = 60;

function limitStrony() {
  const n = Number(process.env.ADA_LIMIT_DOBOWY);
  return process.env.ADA_LIMIT_DOBOWY?.trim() && Number.isInteger(n) && n >= 0 ? n : 200;
}

/** Przeglądarka przy POST zawsze podaje Origin. Brak albo obcy adres to nie nasza strona. */
export function zNaszejStrony(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

// Drugi licznik, w pamięci kopii funkcji: łapie równoległe zapytania,
// które odczytały z Runtime Cache tę samą wartość.
const lokalne = new Map<string, number>();
let lokalnyDzien = '';

async function zwieksz(klucz: string, dzien: string) {
  if (lokalnyDzien !== dzien) { lokalne.clear(); lokalnyDzien = dzien; }
  const lokalnie = (lokalne.get(klucz) ?? 0) + 1;
  lokalne.set(klucz, lokalnie);
  const cache = getCache({ namespace: 'ada' });
  const zapisane = await cache.get(`${dzien}:${klucz}`);
  const ile = Math.max(typeof zapisane === 'number' ? zapisane + 1 : 1, lokalne.get(klucz) ?? lokalnie);
  lokalne.set(klucz, ile);
  await cache.set(`${dzien}:${klucz}`, ile, { ttl: DOBA, name: 'ada-limit' });
  return ile;
}

/** Czy to zapytanie może pójść do płatnego modelu. */
export async function wolnoPytacModel(ip: string, czat: 'glowna' | 'konsultacja'): Promise<boolean> {
  try {
    const { isBot } = await checkBotId({ advancedOptions: { checkLevel: 'basic' } });
    if (isBot) {
      console.warn(`[ada:${czat}] automat, odpowiada scenariusz`);
      return false;
    }
  } catch (err) {
    // Poza Vercelem usługa nie działa. Awaria nie blokuje ludzi, zostają limity.
    if (process.env.VERCEL) console.error(`[ada:${czat}] BotID nie odpowiada`, err instanceof Error ? err.name : '');
  }
  try {
    const dzien = new Date().toISOString().slice(0, 10);
    // Adres IP zapisujemy tylko jako skrót, na dobę.
    const skrot = createHash('sha256').update(`${dzien}:${ip}`).digest('hex').slice(0, 24);
    if (await zwieksz(`ip:${skrot}`, dzien) > NA_ADRES) {
      console.warn(`[ada:${czat}] limit dobowy adresu`);
      return false;
    }
    if (await zwieksz(`strona:${czat}`, dzien) > limitStrony()) {
      console.warn(`[ada:${czat}] limit dobowy strony, odpowiada scenariusz`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[ada:${czat}] licznik nie działa`, err instanceof Error ? err.name : '');
    return false;
  }
}

/**
 * Zostawia najnowszą część rozmowy, która mieści się w limicie bajtów.
 * Bajty, nie znaki: token to co najmniej jeden bajt, więc to twarda granica kosztu.
 * Odcina po dwie wiadomości, żeby zachować kolejność ról.
 */
export function skroc<T extends { content: string }>(historia: T[], maxBajtow: number): T[] {
  let suma = historia.reduce((n, m) => n + Buffer.byteLength(m.content), 0);
  let od = 0;
  while (suma > maxBajtow && od + 2 < historia.length) {
    suma -= Buffer.byteLength(historia[od].content) + Buffer.byteLength(historia[od + 1].content);
    od += 2;
  }
  return historia.slice(od);
}
