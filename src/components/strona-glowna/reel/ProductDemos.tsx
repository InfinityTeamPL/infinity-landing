const money = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });

const packages = [
  { title: "Faktury", source: "z KSeF", rows: [
    { name: "Hurtownia Nova", cents: 80924, step: 0 },
    { name: "Dostawca energii", cents: 214000, step: 3 },
  ] },
  { title: "Wypłaty", source: "z poczty", rows: [
    { name: "Lista płac", cents: 485000, step: 1 },
    { name: "Wynagrodzenie", cents: 512000, step: 4 },
  ] },
  { title: "Podatki", source: "z poczty", rows: [
    { name: "ZUS", cents: 841200, step: 2 },
    { name: "PIT-4", cents: 312000, step: 5 },
  ] },
];

export function InvoiceDemo() {
  return (
    <figure className="product-screen invoice-demo">
      <figcaption><span>InvoPay · Do opłaty</span><span className="screen-phase">Dane przykładowe</span></figcaption>
      <div className="invoice-packages">
        {packages.map((group) => (
          <div className="invoice-package" data-package key={group.title}>
            <header><strong>{group.title}</strong><small>{group.source}</small></header>
            <p className="invoice-total" data-pack-total>{money.format(group.rows.reduce((sum, row) => sum + row.cents, 0) / 100)}</p>
            <ul>
              {group.rows.map((row) => (
                <li key={row.name} data-step={row.step} data-cents={row.cents}>
                  <span>{row.name}</span><b>{money.format(row.cents / 100)}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="invoice-exception" data-step="6">
        <strong>Nowy rachunek dostawcy</strong>
        <span>Faktura Serwis IT czeka na sprawdzenie. Poza paczką.</span>
      </div>
    </figure>
  );
}

const messages = [
  { speaker: "ada", text: "Cześć! Tu Ada. Czego dotyczy zlecenie?" },
  { speaker: "client", text: "Cieknie mi kran w kuchni." },
  { speaker: "ada", text: "W jakim mieście i na kiedy potrzebujesz hydraulika?" },
  { speaker: "client", text: "W Zamościu, najlepiej w tym tygodniu." },
  { speaker: "ada", text: "Mam miejsce i termin. Jaki budżet mam podać fachowcom?" },
];

export function AdaDemo() {
  return (
    <figure className="product-screen ada-demo">
      <div className="ada-top">
        <img src="/projekty-reel/ada.webp" width={42} height={42} alt="" />
        <div><strong>Ada</strong><small>asystentka zleceń</small></div>
        <ol className="ada-steps">
          {['Kategoria', 'Miejsce', 'Termin', 'Budżet', 'Kontakt'].map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <div className="ada-viewport">
        <div className="ada-thread">
          {messages.map((message, step) => (
            <p key={message.text} className={message.speaker === "client" ? "ada-client" : "ada-message"} data-step={step}>
              {message.text}
            </p>
          ))}
        </div>
      </div>
      <div className="ada-composer"><span className="ada-typing" hidden>Ada pisze <i /><i /><i /></span><span className="ada-idle">Napisz wiadomość…</span></div>
      <figcaption>Przykładowa rozmowa w interfejsie Zleć Mi To</figcaption>
    </figure>
  );
}
