// Wspólne typy i stałe czatu Ady na stronie głównej (serwer i przeglądarka).
// Wiedza i instrukcja dla modelu siedzą osobno w asystent-wiedza.ts,
// żeby nie trafiały do paczki wysyłanej do przeglądarki.

export type Wiadomosc = { role: 'user' | 'assistant'; content: string };

export const POLA_ZLECENIA = [
  { klucz: 'rodzaj', etykieta: 'Co budujemy' },
  { klucz: 'branza', etykieta: 'Firma i branża' },
  { klucz: 'proces', etykieta: 'Zadanie agenta' },
  { klucz: 'skala', etykieta: 'Skala' },
  { klucz: 'systemy', etykieta: 'Kanały i systemy' },
  { klucz: 'termin', etykieta: 'Termin' },
  { klucz: 'budzet', etykieta: 'Budżet' },
] as const;

export type KluczZlecenia = (typeof POLA_ZLECENIA)[number]['klucz'];
export type Zlecenie = Record<KluczZlecenia, string>;

export const PUSTE_ZLECENIE: Zlecenie = {
  rodzaj: '', branza: '', proces: '', skala: '', systemy: '', termin: '', budzet: '',
};

// Ada może podsunąć tylko stronę z tej listy, więc nie wymyśli adresu.
export const STRONY = {
  '/cennik': 'Cennik wdrożeń i utrzymania',
  '/kalkulator': 'Kalkulator zwrotu z automatyzacji',
  '/uslugi/agent-glosowy-ai': 'Agent głosowy AI',
  '/uslugi/chatbot-ai': 'Chatbot i agent wielokanałowy',
  '/uslugi/automatyzacja-procesow-ai': 'Automatyzacja procesów',
  '/uslugi/automatyzacja-hr': 'Automatyzacja HR i kadr',
  '/uslugi/automatyzacja-obslugi-klienta': 'Automatyzacja obsługi klienta',
  '/branze': 'Rozwiązania według branż',
  '/szkolenia': 'Szkolenia AI dla zespołów',
  '/akademia': 'Akademia: kurs Claude i Codex',
} as const;

export type Strona = keyof typeof STRONY;

export type Odpowiedz = {
  text: string;
  chips: string[];
  zlecenie: Zlecenie;
  gotowe: boolean;
  strona: Strona | '';
};

/** Zdarzenia wysyłane z /api/chat, po jednym obiekcie JSON w linii. */
export type Zdarzenie =
  | { typ: 'tekst'; tekst: string }
  | { typ: 'koniec'; odpowiedz: Odpowiedz; tryb: 'ai' | 'podstawowy' };

export const MAX_ZNAKOW = 1000;
export const MAX_TUR = 20;

export const POWITANIE =
  'Cześć, tu Ada. Powiedz, jaką pracę chcesz zdjąć z zespołu, a dobiorę agenta i spiszę zamówienie. Możesz też po prostu o coś zapytać.';

export const STARTERY = [
  { tytul: 'Agent do telefonów', opis: 'Odbiera, umawia, spisuje zgłoszenia', tekst: 'Chcę agenta, który odbiera telefony w mojej firmie.' },
  { tytul: 'Odpowiedzi na zapytania', opis: 'Mail, WhatsApp albo czat na stronie', tekst: 'Potrzebuję agenta, który odpisuje na zapytania klientów.' },
  { tytul: 'Faktury i dokumenty', opis: 'KSeF, paczki przelewów, raporty z Excela', tekst: 'Chcę zautomatyzować faktury i dokumenty.' },
  { tytul: 'Szkolenie z Claude i Codex', opis: 'Dla zespołu, na Waszych zadaniach', tekst: 'Interesuje mnie szkolenie z Claude i Codex dla zespołu.' },
  { tytul: 'Ile to kosztuje?', opis: 'Wdrożenie, utrzymanie, czas', tekst: 'Ile kosztuje wdrożenie agenta AI i ile to trwa?' },
  { tytul: 'Nie wiem, od czego zacząć', opis: 'Kilka pytań i propozycja', tekst: 'Nie wiem, od czego zacząć. Pomóż mi wybrać proces do automatyzacji.' },
];

export function ilePol(z: Zlecenie) {
  return POLA_ZLECENIA.filter(({ klucz }) => z[klucz]).length;
}

/** Tekst zamówienia do edycji przed wysłaniem. */
export function opisZlecenia(z: Zlecenie) {
  return POLA_ZLECENIA.filter(({ klucz }) => z[klucz]).map(({ klucz, etykieta }) => `${etykieta}: ${z[klucz]}`).join('\n');
}

/**
 * Wyciąga pole "text" z niedokończonego JSON-a, żeby odpowiedź pojawiała się
 * na bieżąco. Urwaną sekwencję ucieczki pomijamy do następnej porcji.
 */
export function tekstZFragmentu(json: string): string {
  const start = json.match(/^\s*\{\s*"text"\s*:\s*"/);
  if (!start) return '';
  let i = start[0].length;
  const od = i;
  while (i < json.length && json[i] !== '"') {
    if (json[i] !== '\\') { i += 1; continue; }
    const dlugosc = json[i + 1] === 'u' ? 6 : 2;
    if (i + dlugosc > json.length) break;
    i += dlugosc;
  }
  try {
    return JSON.parse(`"${json.slice(od, i)}"`);
  } catch {
    return '';
  }
}

/** Sprawdza kształt odpowiedzi modelu. Zwraca null, gdy nie da się jej użyć. */
export function sprawdzOdpowiedz(x: unknown): Odpowiedz | null {
  if (!x || typeof x !== 'object') return null;
  const o = x as Record<string, unknown>;
  if (typeof o.text !== 'string' || !o.text.trim()) return null;
  const z = (o.zlecenie && typeof o.zlecenie === 'object' ? o.zlecenie : {}) as Record<string, unknown>;
  const zlecenie = { ...PUSTE_ZLECENIE };
  for (const { klucz } of POLA_ZLECENIA) {
    const v = z[klucz];
    if (typeof v === 'string') zlecenie[klucz] = v.trim().slice(0, 400);
  }
  const chips = Array.isArray(o.chips)
    ? Array.from(new Set(o.chips.filter((c): c is string => typeof c === 'string' && !!c.trim() && c.length <= 70))).slice(0, 4)
    : [];
  return {
    text: o.text.trim(),
    chips,
    zlecenie,
    gotowe: o.gotowe === true && ilePol(zlecenie) > 0,
    strona: typeof o.strona === 'string' && o.strona in STRONY ? (o.strona as Strona) : '',
  };
}
