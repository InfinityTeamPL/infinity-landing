"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { mountProjectShowcase } from "./player";
import "./reel.css";

const assets = "/projekty-reel";
const projects = [
  { id: "invopay", nazwa: "InvoPay.pl", film: "invopay", styl: "invo-video", etykieta: "InvoPay / dane przykładowe", tytul: "Od faktury do paczki przelewów." },
  { id: "requests", nazwa: "Zleć Mi To", film: "zlecmito", styl: "zlec-video", etykieta: "Zleć Mi To / przykładowa rozmowa", tytul: "Rozmowa zamiast formularza." },
  { id: "cloud", nazwa: "ClawLabs", film: "clawlabs", styl: "claw-video", etykieta: "ClawLabs / dane przykładowe", tytul: "Własny agent AI w chmurze UE." },
  { id: "agri", nazwa: "AgriClaw", film: "agriclaw", styl: "agri-video", etykieta: "AgriClaw / dane przykładowe", tytul: "Cyfrowy agronom w telefonie." },
  { id: "jasiel", nazwa: "Transport", film: "transport", styl: "transport-video", etykieta: "Program dla przewoźników / dane przykładowe", tytul: "Która linia zarabia?" },
  { id: "wave", nazwa: "Asystenci głosowi", film: "glosowi", styl: "glos-video", etykieta: "Asystenci Głosowi / przykładowa rozmowa", tytul: "Infolinia, która zna rozkład." },
  { id: "hr", nazwa: "Superkadrowa.pl", film: "superkadrowa", styl: "hr-video", etykieta: "Superkadrowa / przykładowa rozmowa", tytul: "Asystentka kadrowa z podstawą prawną." },
];

// Reel projektów w karcie hero: siedem krótkich filmów gra samo, jeden po drugim.
// Źródła filmów (HyperFrames) są w katalogu filmy/.
export default function ReelProjektow() {
  const root = useRef<HTMLElement>(null);
  // Okładka pierwszego filmu to największy element na telefonie, więc ma pierwszeństwo.
  preload(`${assets}/${projects[0].film}-film-poster.webp`, { as: "image", fetchPriority: "high" });
  useEffect(() => {
    if (root.current) return mountProjectShowcase(root.current);
  }, []);

  return (
    <section ref={root} className="project-showcase reel-kontener" aria-label="Nasze projekty w ruchu">
      <div className="reel-frame">
        <div className="reel-stage" id="reel-stage" aria-hidden="true">
          {projects.map(({ id, film, styl, etykieta, tytul }, index) => (
            <div key={id} className={`scene ${styl}`} data-scene={id} hidden={index !== 0}>
              <div className="video-layout">
                <video muted playsInline preload="none" src={`${assets}/${film}-film.mp4`} {...(index === 0 ? { poster: `${assets}/${film}-film-poster.webp` } : { "data-poster": `${assets}/${film}-film-poster.webp` })} />
                <div className="video-caption"><span>{etykieta}</span><strong>{tytul}</strong></div>
              </div>
            </div>
          ))}
        </div>
        <div className="reel-controls">
          <button className="reel-arrow" id="previous-scene" type="button" aria-label="Poprzedni projekt">←</button>
          <button id="play-scene" type="button">Odtwórz</button>
          <input id="reel-time" type="range" min={0} max={1000} defaultValue={1000} aria-label="Pozycja w animacji" />
          <button className="reel-arrow" id="next-scene" type="button" aria-label="Następny projekt">→</button>
        </div>
      </div>
      <div className="project-list" role="group" aria-label="Wybierz projekt">
        {projects.map(({ id, nazwa }, index) => <button key={id} type="button" data-project={id} aria-pressed={index === 0}>{nazwa}</button>)}
      </div>
      <div className="project-caption">
        <p id="reel-position">01 / 07</p>
        <p id="project-copy" hidden>Film na danych przykładowych: faktury przychodzą z KSeF, a ta z nowym kontem dostawcy czeka, aż ją sprawdzisz. Reszta trafia do jednej paczki przelewów.</p>
        <a id="project-link" href="https://invopay.pl" target="_blank" rel="noopener noreferrer">InvoPay.pl →</a>
      </div>
    </section>
  );
}
