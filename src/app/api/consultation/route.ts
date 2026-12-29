import { NextResponse } from 'next/server';
import { rateLimit } from '@/lib/api-utils';
import { cost, guidedReply, MAX_INPUT, MAX_TURNS, type Message, type ConsultationTopic } from '@/lib/consultation';
import { skroc, wolnoPytacModel, zNaszejStrony } from '@/lib/ochrona-ady';

function validHistory(value: unknown): value is Message[] {
  return Array.isArray(value) && value.length >= 2 && value.length <= MAX_TURNS * 2 &&
    value.length % 2 === 0 && value.every((m, index) =>
      m && m.role === (index % 2 === 0 ? 'assistant' : 'user') &&
      typeof m.content === 'string' && m.content.trim().length > 0 &&
      m.content.length <= (m.role === 'user' ? MAX_INPUT : 1300));
}

export async function POST(request: Request) {
  if (!zNaszejStrony(request)) return NextResponse.json({ error: 'Ada odpowiada tylko na naszej stronie.' }, { status: 403 });
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!rateLimit('ada:' + ip, 12, 60_000)) return NextResponse.json({ error: 'Poczekaj minutę, zanim wyślesz kolejną wiadomość.' }, { status: 429 });
  const body = await request.json().catch(() => null);
  if (!body || !['pricing', 'voicebot'].includes(body.topic) || !validHistory(body.history)) {
    return NextResponse.json({ error: 'Nie udało się odczytać rozmowy.' }, { status: 400 });
  }
  const { topic, history } = body;
  const fallback = () => NextResponse.json({ ...guidedReply(topic, history), mode: 'guided' });
  const directKey = process.env.OPENAI_API_KEY;
  const deploymentToken = process.env.VERCEL === '1'
    ? request.headers.get('x-vercel-oidc-token') || process.env.VERCEL_OIDC_TOKEN : undefined;
  const gatewayKey = process.env.AI_GATEWAY_API_KEY || deploymentToken;
  const providers = [
    { key: directKey, endpoint: 'https://api.openai.com/v1', model: process.env.OPENAI_MODEL || 'gpt-4o-mini' },
    { key: gatewayKey, endpoint: 'https://ai-gateway.vercel.sh/v1', model: 'openai/gpt-4.1-mini' },
  ];
  if (!providers.some(p => p.key) || !await wolnoPytacModel(ip, 'konsultacja')) return fallback();
  for (const provider of providers) {
    if (!provider.key) continue;
    const reply = await askModel(provider.endpoint, provider.key, provider.model, topic, history);
    if (reply) return reply;
  }
  return fallback();
}

async function askModel(endpoint: string, key: string, model: string, topic: ConsultationTopic, history: Message[]) {
  try {
    const response = await fetch(endpoint + '/chat/completions', {
      method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(14000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: model.trim(),
        response_format: { type: 'json_object' },
        max_completion_tokens: 520,
        messages: [{ role: 'system', content: `Jesteś Ada, asystentka Infinity Tech na stronie ${topic === 'voicebot' ? 'voicebota' : 'cennika'}. Rozmawiasz po polsku na ty. Pomóż ocenić jeden proces firmy. Odpowiadaj najpierw na ostatnie pytanie, odnoś się do konkretów z historii i uwzględniaj poprawki. Pytaj najwyżej o jedną brakującą rzecz. Jeśli rozmówca powiedział „tylko po godzinach”, przyjmij to za ustalone i zapytaj np. o zadanie po odebraniu telefonu. Klient może pominąć skalę lub system. Jeśli wiadomo, co automatyzować, w jakiej skali i z czym to połączyć, zaproponuj zakończenie. Nigdy nie proś o dane kontaktowe. Nie składasz ofert. Rozmówca może sam wysłać podsumowanie do zespołu przyciskiem, po podaniu e-maila i zgodzie na kontakt. Fakty z oferty: ${cost} Małe wdrożenie 2–4 tygodnie, większe 1–3 miesiące. W voicebocie dochodzi koszt telefonii i minut. Voicebot może odebrać po godzinach, umawiać wizyty i przekazywać rozmowy do pracownika. Dostęp integracji trzeba potwierdzić. Nie wymyślaj referencji, gwarancji, indywidualnych cen ani danych. Gdy brakuje informacji powiedz, co należy sprawdzić. Rozmowa służy wyłącznie temu tematowi. Odpowiadaj JSON: {"text":"1–3 krótkie zdania, do 650 znaków","chips":["2 lub 3 krótkie możliwe odpowiedzi rozmówcy, do 48 znaków każda"],"brief":"krótki opis tylko faktów podanych przez użytkownika, puste jeśli nie opisał procesu"}. Pod koniec możesz użyć przycisku Pokaż podsumowanie. Nie podawaj linków ani markdownu.` }, ...skroc(history, 16_000).map(({ role, content }: Message) => ({ role, content }))],
      }),
    });
    if (!response.ok) {
      console.warn('Consultation model returned', new URL(endpoint).hostname, response.status);
      return null;
    }
    const data = await response.json();
    const reply = JSON.parse(data.choices[0].message.content);
    if (typeof reply.text !== 'string' || !reply.text.trim() || reply.text.length > 1200 ||
        !Array.isArray(reply.chips) || typeof reply.brief !== 'string') return null;
    const chips = Array.from(new Set<string>(reply.chips.filter((x: unknown) =>
      typeof x === 'string' && x.trim().length > 0 && x.length <= 60))).slice(0, 3);
    return NextResponse.json({ text: reply.text.trim(), chips: chips.length ? chips : guidedReply(topic, history).chips,
      brief: reply.brief.trim().slice(0, 1800), mode: 'ai' });
  } catch {
    return null;
  }
}
