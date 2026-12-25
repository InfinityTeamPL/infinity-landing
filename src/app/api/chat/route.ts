import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { rateLimit } from '@/lib/api-utils';
import {
  MAX_TUR, MAX_ZNAKOW, PUSTE_ZLECENIE, sprawdzOdpowiedz, tekstZFragmentu,
  type Odpowiedz, type Wiadomosc, type Zdarzenie,
} from '@/lib/asystent';
import { INSTRUKCJA, SCHEMAT } from '@/lib/asystent-wiedza';
import { skroc, wolnoPytacModel, zNaszejStrony } from '@/lib/ochrona-ady';

export const maxDuration = 60;

const MODEL = process.env.ANTHROPIC_MODEL?.trim() || 'claude-opus-5-6';

/** Rozmowa zaczyna i kończy się wiadomością rozmówcy, role idą na zmianę. */
function poprawnaHistoria(x: unknown): x is Wiadomosc[] {
  return Array.isArray(x) && x.length % 2 === 1 && x.length <= MAX_TUR * 2 - 1 &&
    x.every((m, i) => m && m.role === (i % 2 ? 'assistant' : 'user') &&
      typeof m.content === 'string' && !!m.content.trim() &&
      m.content.length <= (i % 2 ? 4000 : MAX_ZNAKOW));
}

/** Pytania trybu podstawowego, po kolei. Odpowiedź rozmówcy trafia do pola, o które pytaliśmy. */
const KROKI = [
  { pole: 'proces', pytanie: 'Jaką pracę miałby przejąć agent?', chips: ['Odbieranie telefonów', 'Odpisywanie na zapytania', 'Faktury i dokumenty'] },
  { pole: 'branza', pytanie: 'Czym zajmuje się firma i ile osób przy tym pracuje?', chips: ['Usługi, do 10 osób', 'Handel, do 50 osób', 'Większa firma'] },
  { pole: 'skala', pytanie: 'Ile takich spraw macie w typowym tygodniu?', chips: ['Do 50 tygodniowo', 'Około 150 tygodniowo', 'Jeszcze nie wiem'] },
  { pole: 'systemy', pytanie: 'Z jakich programów i kanałów korzystacie przy tej pracy?', chips: ['Telefon i kalendarz', 'Poczta i Excel', 'Jeszcze nie wiem'] },
] as const;

/** Prosta rozmowa według scenariusza, gdy nie ma klucza albo model nie odpowiada. */
function odpowiedzPodstawowa(historia: Wiadomosc[]): Odpowiedz {
  const zlecenie = { ...PUSTE_ZLECENIE };
  const wypowiedzi = historia.filter((m) => m.role === 'user').map((m) => m.content.trim());
  let krok = 0;
  for (const w of wypowiedzi) {
    // Pytanie rozmówcy nie jest odpowiedzią na nasze, więc nie wypełnia pola.
    if (krok >= KROKI.length || w.endsWith('?')) continue;
    if (/^(jeszcze )?nie wiem/i.test(w)) {
      if (krok > 0) krok += 1;
      continue;
    }
    zlecenie[KROKI[krok].pole] = w.slice(0, 300);
    krok += 1;
  }
  const ostatnia = wypowiedzi[wypowiedzi.length - 1];
  const wstep = /koszt|cen[aęyn]|ile (to )?(zapłac|kosztuj)/i.test(ostatnia)
    ? 'Małe wdrożenie zaczyna się od 5 000 zł netto, a utrzymanie kosztuje 249, 499 albo 799 zł netto miesięcznie. '
    : ostatnia.endsWith('?') ? 'Na to najlepiej odpowie zespół, dopisz to pytanie do zamówienia. ' : '';
  const nastepny = KROKI[krok];
  return {
    text: wstep + (nastepny?.pytanie ?? 'Mam już najważniejsze rzeczy. Sprawdź zamówienie pod rozmową i wyślij je, a zespół wróci z odpowiedzią.'),
    chips: nastepny ? [...nastepny.chips] : [],
    zlecenie,
    gotowe: !!zlecenie.proces && krok >= 3,
    strona: '',
  };
}

async function zapytajClaude(historia: Wiadomosc[], signal: AbortSignal, wyslij: (z: Zdarzenie) => void) {
  const client = new Anthropic({ maxRetries: 1, timeout: 45_000 });
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 3000,
    // Gdy filtr bezpieczeństwa odrzuci zwykłe pytanie, odpowiada model zapasowy.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: INSTRUKCJA, cache_control: { type: 'ephemeral' } }],
    output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMAT } },
    messages: skroc(historia, 16_000).map(({ role, content }) => ({ role, content })),
  }, { signal });

  let json = '';
  let pokazane = '';
  for await (const e of stream) {
    if (e.type === 'content_block_start' && e.content_block.type === 'text') json = '';
    if (e.type !== 'content_block_delta' || e.delta.type !== 'text_delta') continue;
    json += e.delta.text;
    const tekst = tekstZFragmentu(json);
    if (tekst && tekst !== pokazane) {
      pokazane = tekst;
      wyslij({ typ: 'tekst', tekst });
    }
  }
  const wynik = await stream.finalMessage();
  if (wynik.stop_reason === 'refusal') {
    return sprawdzOdpowiedz({
      text: 'Na to nie odpowiem. Mogę za to pomóc dobrać agenta AI do pracy w Twojej firmie. Jaki proces zajmuje Wam najwięcej czasu?',
      chips: ['Telefony od klientów', 'Faktury i dokumenty', 'Zapytania mailowe'],
    });
  }
  if (wynik.stop_reason !== 'end_turn') {
    console.warn('[chat] niepełna odpowiedź modelu:', wynik.stop_reason);
    return null;
  }
  return sprawdzOdpowiedz(JSON.parse(json));
}

export async function POST(request: Request) {
  if (!zNaszejStrony(request)) {
    return NextResponse.json({ error: 'Ada odpowiada tylko na naszej stronie.' }, { status: 403 });
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!rateLimit(`czat:${ip}`, 12, 60_000)) {
    return NextResponse.json({ error: 'Za dużo wiadomości naraz. Odczekaj chwilę i wyślij jeszcze raz.' }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const historia = body?.historia;
  if (!poprawnaHistoria(historia)) {
    return NextResponse.json({ error: 'Nie udało się odczytać rozmowy. Zacznij nową.' }, { status: 400 });
  }

  const zModelem = !!process.env.ANTHROPIC_API_KEY && await wolnoPytacModel(ip, 'glowna');

  const enc = new TextEncoder();
  const przerwij = new AbortController();
  request.signal.addEventListener('abort', () => przerwij.abort());

  const strumien = new ReadableStream<Uint8Array>({
    async start(c) {
      const wyslij = (z: Zdarzenie) => c.enqueue(enc.encode(JSON.stringify(z) + '\n'));
      try {
        let odpowiedz: Odpowiedz | null = null;
        if (zModelem) {
          try {
            odpowiedz = await zapytajClaude(historia, przerwij.signal, wyslij);
          } catch (err) {
            if (przerwij.signal.aborted) return;
            // Bez treści rozmowy w logach, sam rodzaj błędu.
            if (err instanceof Anthropic.AuthenticationError) console.error('[chat] klucz Anthropic odrzucony');
            else if (err instanceof Anthropic.RateLimitError) console.error('[chat] limit zapytań Anthropic');
            else if (err instanceof Anthropic.APIError) console.error('[chat] błąd API Anthropic', err.status, err.message);
            else console.error('[chat] nieoczekiwany błąd', err instanceof Error ? err.name : '');
          }
        }
        if (przerwij.signal.aborted) return;
        wyslij(odpowiedz
          ? { typ: 'koniec', odpowiedz, tryb: 'ai' }
          : { typ: 'koniec', odpowiedz: odpowiedzPodstawowa(historia), tryb: 'podstawowy' });
      } finally {
        try { c.close(); } catch { /* przeglądarka już się rozłączyła */ }
      }
    },
    cancel() { przerwij.abort(); },
  });

  return new Response(strumien, {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store, no-transform' },
  });
}
