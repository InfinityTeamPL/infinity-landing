export type ConsultationTopic = 'voicebot' | 'pricing';
export type Message = { role: 'assistant' | 'user'; content: string };
export type Reply = { text: string; chips: string[]; brief: string };
export const MAX_INPUT = 700;
export const MAX_TURNS = 24;
export const cost = 'Małe wdrożenie jednego procesu zaczyna się od 5 000 zł netto. Utrzymanie kosztuje od 249 do 799 zł netto miesięcznie. Integracje wyceniamy po sprawdzeniu zakresu.';
const duration = 'Jeden proces na jednym kanale zwykle uruchamiamy w 2–4 tygodnie. Przy kilku integracjach zakładamy 1–3 miesiące.';
const starters = {
  voicebot: ['Umawianie wizyt', 'Telefony po godzinach', 'Ile kosztuje voicebot?'],
  pricing: ['Obsługa zapytań klientów', 'Obieg faktur', 'Co obejmuje cena?'],
};

export function opening(topic: ConsultationTopic): Reply {
  return {
    text: topic === 'voicebot'
      ? 'Cześć, tu Ada. Kiedy w Twojej firmie najtrudniej odebrać telefon? Możesz też zapytać mnie o voicebota.'
      : 'Cześć, tu Ada. Jaką pracę chcesz zdjąć z zespołu? Pomogę Ci ustalić, co warto uwzględnić w wycenie.',
    chips: starters[topic], brief: '',
  };
}

function normalize(text: string) {
  return text.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function questionAnswer(input: string) {
  const value = normalize(input);
  if (/koszt|cen[aeęy]|cennik|abonament|utrzymani|wycen/.test(value)) return cost;
  if (/jak dlugo|ile (to )?(trwa|potrwa)|czas wdrozenia|kiedy (start|wdrozenie)/.test(value)) return duration;
  if (/integr|kalendarz|crm/.test(value) && /\?|czy |jak /.test(value)) return 'Możemy połączyć agenta z kalendarzem albo CRM. Przed wyceną sprawdzamy, czy system pozwala odczytywać dane oraz zapisywać zmiany.';
  if (/czlowiek|pracownik|konsultant/.test(value) && /\?|czy |jak /.test(value)) return 'Można ustalić, kiedy agent przekazuje sprawę pracownikowi. Po godzinach może zebrać temat do oddzwonienia.';
  if (/demo|przetestowac/.test(value)) return 'Na stronie voicebota, w materiałach powiązanych, znajdziesz demo infolinii z rozkładem autobusów. Możesz zapytać o odjazd z wybranego przystanku.';
  return '';
}

// A small, predictable conversation when the model is unavailable. Rebuild the brief
// from what the visitor said so undo and retries also work without server storage.
export function guidedReply(topic: ConsultationTopic, history: Message[]): Reply {
  const statements: string[] = [];
  let scale = '', system = '';
  for (const { role, content } of history) {
    if (role !== 'user') continue;
    const statement = content.split(/(?<=[.!?])\s+/).filter(part =>
      !questionAnswer(part) && !/\?|^(czy |jak |kiedy |ile |gdzie |podsumuj)/.test(normalize(part))).join(' ').trim();
    if (!statement) continue;
    const amount = statement.match(/(?:do |ponad |ok\. |około )?\d+(?:[–-]\d+)?\s*(?:telefon\S*|połącze\S*|rozm\S*|wizyt\S*|faktur\S*|spraw\S*|wiadomoś\S*)?(?:\s*(?:tygodniowo|miesięcznie|dziennie|w tygodniu|na tydzień|na dobę))?/i);
    const tool = statement.match(/Google Calendar|Outlook|HubSpot|Excel|Subiekt|bez integracji|bez systemu|system rezerwacji|system księgowy/i);
    if (amount) scale = amount[0].trim();
    if (tool) system = tool[0];
    if (!statements.length || (!amount && !tool && !/nie wiem|do ustalenia|pomiń/i.test(statement))) statements.push(statement);
    if (/nie wiem|do ustalenia|pomiń/i.test(statement)) {
      if (!scale) scale = 'Do ustalenia';
      else if (!system) system = 'Do ustalenia';
    } else if (statements.length > 1 && scale && !system) system = statement;
  }
  const task = statements[0] || '';
  const invoice = /faktur|ksieg/.test(normalize(task));
  const booking = /wizyt|termin|rezerw/.test(normalize(task));
  const calls = topic === 'voicebot' || /telefon|polacz|dzwon/.test(normalize(task));
  const unit = invoice ? 'faktur' : calls ? 'połączeń' : 'spraw';
  let text = opening(topic).text, chips = starters[topic];
  let brief = '';
  if (task) {
    brief = [`Proces: ${task}`, `Skala: ${scale || 'Do ustalenia'}`, `System: ${system || 'Do ustalenia'}`].join('\n');
    if (!scale) {
      text = invoice ? 'Zacznijmy od obiegu dokumentów. Ile faktur przechodzi przez zespół miesięcznie?' :
        booking ? 'Przy umawianiu wizyt liczy się obciążenie rejestracji. Ile takich spraw macie w tygodniu?' :
        `Ile takich ${unit} macie w typowym tygodniu?`;
      const period = invoice ? 'miesięcznie' : 'tygodniowo';
      chips = [`Do 50 ${period}`, `Około 150 ${period}`, 'Jeszcze nie wiem'];
    } else if (!system) {
      text = invoice ? 'Gdzie zespół zapisuje dziś faktury po ich sprawdzeniu?' :
        booking ? 'W czym recepcja sprawdza wolne terminy i zapisuje wizyty?' :
        'Gdzie po obsłużeniu sprawy powinno trafić ustalenie z klientem?';
      chips = invoice ? ['Excel', 'System księgowy', 'Do ustalenia'] :
        booking ? ['Google Calendar', 'System rezerwacji', 'Do ustalenia'] : ['HubSpot', 'Outlook', 'Bez integracji'];
    } else {
      text = invoice ? 'W pilocie warto prześledzić jedną fakturę od wpływu do akceptacji. Który etap zabiera najwięcej czasu?' :
        booking ? 'Możemy zacząć od jednego typu wizyty. Jak recepcja ma obsługiwać wyjątki, na przykład brak wolnego terminu?' :
        'Od którego rodzaju spraw zaczęlibyśmy próbę i kiedy pracę powinien przejąć człowiek?';
      chips = invoice ? ['Sprawdzanie duplikatów', 'Akceptacja faktur', 'Pokaż podsumowanie'] :
        booking ? ['Zaproponować inny termin', 'Poprosić o oddzwonienie', 'Pokaż podsumowanie'] :
        ['Przekazać do pracownika', 'Zapisać prośbę o kontakt', 'Pokaż podsumowanie'];
      const extra = statements.slice(1).filter(x => x !== system);
      if (extra.length) {
        brief += '\nDodatkowe ustalenia: ' + extra.join('. ');
        text = 'Dopisałam to do opisu. Możesz go teraz przejrzeć albo zapytać mnie o koszt lub termin pilota.';
        chips = ['Pokaż podsumowanie', 'Ile trwa wdrożenie?', 'Ile to kosztuje?'];
      }
    }
  }
  const last = history.at(-1)?.content || '';
  let answer = questionAnswer(last);
  if (calls && answer === cost) answer += ' Przy telefonie dolicz też koszt numeru i minut rozmów.';
  if (answer) text = answer + ' ' + (task ? text : 'Jaki proces rozważasz u siebie?');
  else if (/\?|^(czy |jak |kiedy |ile |gdzie )/.test(normalize(last))) text = 'Tego szczegółu nie potwierdzę w trybie podstawowym. Mogę pomóc z kosztem, terminem lub zakresem integracji. Co chcesz ustalić?';
  return { text, chips, brief };
}
