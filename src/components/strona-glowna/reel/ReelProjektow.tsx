"use client";

import { useEffect, useRef } from "react";
import { mountProjectShowcase } from "./player";
import { AdaDemo, InvoiceDemo } from "./ProductDemos";
import "./reel.css";

const assets = "/projekty-reel";
const projects = [
  ["invopay", "InvoPay.pl"], ["requests", "Zleć Mi To"], ["cloud", "ClawLabs"],
  ["agri", "AgriClaw"], ["jasiel", "Transport"], ["wave", "Asystenci głosowi"], ["hr", "Superkadrowa.pl"],
];

// Reel projektów przeniesiony z aisoftware-landing (te same sceny i animacje),
// zmieszczony w karcie w hero: sceny kręcą się same, jedna po drugiej.
export default function ReelProjektow() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (root.current) return mountProjectShowcase(root.current);
  }, []);

  return (
    <section ref={root} className="project-showcase reel-kontener" aria-label="Nasze projekty w ruchu">
      <div className="reel-frame">
        <div className="reel-stage" id="reel-stage" aria-hidden="true">
          <div className="scene invoices" data-scene="invopay">
            <div className="product-feature">
              <div className="scene-heading"><span>InvoPay / KSeF 2.0</span><strong>Od faktury<br /> do paczki.</strong>
                <p>Dokumenty trafiają do trzech paczek. Nowy rachunek dostawcy wymaga sprawdzenia.</p>
              </div>
              <InvoiceDemo />
            </div>
          </div>
          <div className="scene requests" data-scene="requests" hidden>
            <div className="product-feature">
              <div className="scene-heading"><span>Zleć Mi To</span><strong>Rozmowa zamiast formularza.</strong>
                <p>Klient opisuje usterkę. Ada zbiera usługę, miejsce i termin.</p>
              </div>
              <AdaDemo />
            </div>
          </div>
          <div className="scene recorded-app claw-video" data-scene="cloud" hidden>
            <div className="video-layout">
              <video muted playsInline preload="none" src={`${assets}/clawlabs-film.mp4`} poster={`${assets}/clawlabs-film-poster.webp`} />
              <div className="video-caption"><span>ClawLabs / film produktu</span><strong>Własny agent AI w chmurze UE.</strong></div>
            </div>
          </div>
          <div className="scene recorded-app agri-video" data-scene="agri" hidden>
            <div className="video-layout">
              <video muted playsInline preload="none" src={`${assets}/agriclaw-film.mp4`} poster={`${assets}/agriclaw-film-poster.webp`} />
              <div className="video-caption"><span>AgriClaw / film produktu</span><strong>Cyfrowy agronom w telefonie.</strong></div>
            </div>
          </div>
          <div className="scene transport" data-scene="jasiel" hidden>
            <div className="scene-content">
              <div className="scene-heading"><span>Demo dla przewoźników / transport</span><strong>Tankowanie poza normą.</strong></div>
              <div className="transport-layout">
                <div className="fuel">
                  <header>Kontrola tankowania</header>
                  <div className="fuel-measure"><span>Pojemność baku</span><b>300 l</b><i /></div>
                  <div className="fuel-measure recorded" data-step="1"><span>Zapis tankowania</span><b>382 l</b><i /></div>
                  <p data-step="2"><strong>+82 l</strong> do sprawdzenia</p>
                  <img loading="lazy" className="fuel-evidence" data-step="3" src={`${assets}/jasiel-fuel-screen.webp`} alt="" />
                </div>
                <div className="fleet">
                  <header><strong>Mapa floty GPS</strong><time id="fleet-time">07:50</time></header>
                  <canvas id="fleet-map" /><p>Trasy przykładowe z osobnego dema</p>
                </div>
              </div>
            </div>
          </div>
          <div className="scene calls" data-scene="wave" hidden>
            <div className="scene-content">
              <div className="scene-heading"><span>Asystenci głosowi / Tomek</span><strong>Infolinia przewoźnika.</strong></div>
              <div className="voice-layout">
                <figure className="voice-screen">
                  <img loading="lazy" src={`${assets}/voice-product-screen.webp`} width={1265} height={789} alt="" />
                  <figcaption>Publiczne demo asystenta głosowego</figcaption>
                </figure>
                <div className="call-console">
                  <div id="call-state">Przykładowa rozmowa</div><div className="waveform" />
                  <p data-step="0"><strong>Klient</strong> Czy autobus do Lublina odjedzie zgodnie z rozkładem?</p>
                  <p data-step="1"><strong>Tomek</strong> Już sprawdzam status połączenia.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="scene recorded-app hr-video" data-scene="hr" hidden>
            <div className="video-layout">
              <video muted playsInline preload="none" src={`${assets}/superkadrowa-film.mp4`} poster={`${assets}/superkadrowa-film-poster.webp`} />
              <div className="video-caption"><span>Superkadrowa.pl / film produktu</span><strong>Asystentka kadrowa z podstawą prawną.</strong></div>
            </div>
          </div>
        </div>
        <div className="reel-controls">
          <button className="reel-arrow" id="previous-scene" type="button" aria-label="Poprzedni projekt">←</button>
          <button id="play-scene" type="button">Odtwórz</button>
          <input id="reel-time" type="range" min={0} max={1000} defaultValue={1000} aria-label="Pozycja w animacji" />
          <button className="reel-arrow" id="next-scene" type="button" aria-label="Następny projekt">→</button>
        </div>
      </div>
      <div className="project-list" role="group" aria-label="Wybierz projekt">
        {projects.map(([id, name], index) => <button key={id} type="button" data-project={id} aria-pressed={index === 0}>{name}</button>)}
      </div>
      <div className="project-caption">
        <p id="reel-position">01 / 07</p>
        <p id="project-copy" hidden>Dokumenty trafiają kolejno do paczek faktur, wypłat i podatków. Faktura z nowym rachunkiem dostawcy czeka osobno na sprawdzenie.</p>
        <a id="project-link" href="https://invopay.pl" target="_blank" rel="noopener noreferrer">InvoPay.pl →</a>
      </div>
    </section>
  );
}
