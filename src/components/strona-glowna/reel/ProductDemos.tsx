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
