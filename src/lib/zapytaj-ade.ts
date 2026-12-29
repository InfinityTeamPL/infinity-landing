import { initBotId } from 'botid/client/core';

/** Ile czekamy na niewidoczny test przeglądarki, zanim wyślemy wiadomość bez niego. */
const CZEKAJ_NA_TEST = 6000;

const wyslane = new WeakSet<AbortSignal>();
let zwykly: typeof fetch | null = null;

function przygotuj() {
  if (zwykly) return zwykly;
  const oryginalny = window.fetch.bind(window);
  zwykly = oryginalny;
  // BotID podmienia fetch na własny. Podstawiamy mu wersję, która odnotowuje,
  // że wiadomość naprawdę wyszła, żeby nie wysłać jej drugi raz.
  window.fetch = (cel, opcje) => {
    if (opcje?.signal) wyslane.add(opcje.signal);
    return oryginalny(cel, opcje);
  };
  initBotId({
    protect: ['/api/chat', '/api/consultation'].map((path) => ({
      path, method: 'POST', advancedOptions: { checkLevel: 'basic' as const },
    })),
  });
  return oryginalny;
}

/**
 * Wysyła wiadomość do Ady razem z wynikiem testu BotID. Skrypt testu pobiera się
 * dopiero tutaj, więc nie obciąża wejścia na stronę. Gdy coś go zablokuje, wiadomość
 * idzie bez wyniku i Ada odpowiada według scenariusza.
 */
export async function zapytajAde(adres: '/api/chat' | '/api/consultation', dane: unknown, signal: AbortSignal) {
  const bezTestu = przygotuj();
  const opcje = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dane) };
  const proba = new AbortController();
  const przerwij = () => proba.abort(signal.reason);
  if (signal.aborted) przerwij();
  signal.addEventListener('abort', przerwij, { once: true });

  let zegar: ReturnType<typeof setTimeout> | undefined;
  const zaDlugo = new Promise<null>((gotowe) => {
    zegar = setTimeout(() => { if (!wyslane.has(proba.signal)) gotowe(null); }, CZEKAJ_NA_TEST);
  });
  const zTestem = window.fetch(adres, { ...opcje, signal: proba.signal }).catch((blad: unknown) => {
    if (wyslane.has(proba.signal) || signal.aborted) throw blad;
    return null;
  });
  const przerwane = new Promise<never>((_, odrzuc) => {
    const koniec = () => odrzuc(new DOMException('Przerwano', 'AbortError'));
    if (signal.aborted) koniec();
    signal.addEventListener('abort', koniec, { once: true });
  });
  try {
    const wynik = await Promise.race([zTestem, zaDlugo, przerwane]);
    if (wynik) return wynik;
    proba.abort();
    return await bezTestu(adres, { ...opcje, signal });
  } finally {
    clearTimeout(zegar);
  }
}
