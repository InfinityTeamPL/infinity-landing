const reelProjects = {
  invopay: {duration:21000, href:'https://invopay.pl', copy:'Film na danych przykładowych: faktury przychodzą z KSeF, a ta z nowym kontem dostawcy czeka, aż ją sprawdzisz. Reszta trafia do jednej paczki przelewów.'},
  requests: {duration:20000, href:'https://zlecmi.to', copy:'Film z przykładową rozmową: klient mówi, że cieknie mu kran, Ada dopytuje o miasto i termin, a gotowe zlecenie dostają firmy z okolicy.'},
  cloud: {duration:22000, href:'https://clawlabs.pro', copy:'Film na danych przykładowych: jeden agent odpowiada na trzynastu kanałach, model AI wybierasz sam, a agent pracuje na osobnej maszynie w UE.'},
  agri: {duration:21000, href:'https://agripol.xyz', copy:'Film na danych przykładowych: satelita ogląda pole, agent znajduje suche miejsce, a rano rolnik dostaje radę, żeby dziś nie pryskać, razem z powodem.'},
  jasiel: {duration:24000, href:'/branze/program-dla-przewoznikow-autobusowych', copy:'Film na danych przykładowych: mapa pokazuje przychód na kilometr każdej linii, a wykres wyłapuje kurs, który traci pasażerów. U PGZK-Jasiel analiza przychodów z kursów działa na co dzień. Drogi: © OpenStreetMap.'},
  wave: {duration:20000, href:'https://www.asystenciglosowi.xyz', copy:'Film z przykładową rozmową: pasażer pyta o ostatni autobus, asystent głosowy sprawdza rozkład i podaje godzinę.'},
  hr: {duration:20000, href:'https://superkadrowa.pl', copy:'Film z przykładową rozmową: pracownik pyta o urlop, Janina znajduje artykuł Kodeksu pracy i odpowiada z jego numerem.'}
};

export function mountProjectShowcase(reel) {
  const listeners = new AbortController();
  const on = (target, name, handler) => target.addEventListener(name, handler, {signal:listeners.signal});
  const stage = reel.querySelector('#reel-stage');
  const scenes = [...stage.querySelectorAll('[data-scene]')];
  const projectButtons = [...reel.querySelectorAll('[data-project]')];
  const scrubber = reel.querySelector('#reel-time');
  const playback = reel.querySelector('#play-scene');
  const position = reel.querySelector('#reel-position');
  const caption = reel.querySelector('#project-copy');
  const projectLink = reel.querySelector('#project-link');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(.23,1,.32,1)';
  const bounds = (value) => Math.min(1, Math.max(0, value));
  let active = 0;
  let progress = 1;
  let playing = false;
  let frame = 0;
  let cut;
  let queuedIndex;
  let startAfterCut = false;
  let playSession = 0;
  // Infinity: reel w hero kręci się sam, scena po scenie. Pauza użytkownika
  // (przycisk albo suwak) wyłącza autoodtwarzanie, „Odtwórz” je przywraca.
  let auto = true;
  let inView = false;
  let advance = 0;
  const HOLD = 1800;
  function scheduleNext() {
    clearTimeout(advance);
    if (!auto || !inView || reducedMotion.matches || document.hidden) return;
    advance = setTimeout(() => select((active + 1) % scenes.length), HOLD);
  }
  const current = () => reelProjects[scenes[active].dataset.scene];
  const currentVideo = () => scenes[active].querySelector('video');
  // Okładki dalszych filmów pobieramy tuż przed ich kolejką, nie wszystkie na starcie.
  function loadPoster(index) {
    const video = scenes[index % scenes.length].querySelector('video');
    if (video.dataset.poster) { video.poster = video.dataset.poster; delete video.dataset.poster; }
  }
  function render(value, seekVideo = false) {
    progress = bounds(value);
    scrubber.value = Math.round(progress * 1000);
    scrubber.style.setProperty('--reel-progress', `${progress * 100}%`);
    const {duration} = current();
    scrubber.setAttribute('aria-valuetext', `${(progress * duration / 1000).toFixed(1).replace('.', ',')} s`);
    const video = currentVideo();
    if (video && seekVideo && video.readyState >= 1) {
      video.currentTime = Math.min(progress * video.duration, Math.max(0, video.duration - .08));
    }
  }
  function playhead() {
    playback.disabled = reducedMotion.matches;
    playback.textContent = playing || startAfterCut ? 'Pauza' : progress === 1 ? 'Powtórz' : 'Odtwórz';
  }
  function pause() {
    clearTimeout(frame);
    playSession++;
    currentVideo()?.pause();
    playing = false;
    playhead();
  }
  function play() {
    if (reducedMotion.matches || playing) return;
    if (progress === 1) render(0, true);
    playing = true;
    playhead();
    loadPoster(active + 1);
    const session = ++playSession;
    const video = currentVideo();
    video.play().catch(() => {
      if (session === playSession) {
        pause();
        render(1, true);
        playhead();
      }
    });
    // Pasek postępu odświeżamy 10 razy na sekundę: oko nie widzi różnicy, telefon tak.
    function tick() {
      if (video.readyState >= 2) render(video.currentTime / video.duration);
      if (progress < 1) frame = setTimeout(tick, 100);
      else {
        pause();
        render(1, true);
        scheduleNext();
      }
    }
    frame = setTimeout(tick, 100);
  }
  function select(index) {
    clearTimeout(advance);
    if (cut) { queuedIndex = index; return; }
    if (index === active) return;
    pause();
    const previous = active;
    active = index;
    loadPoster(index);
    const next = scenes[index];
    const project = current();
    const displayName = projectButtons[index].textContent;
    scenes.forEach((scene, i) => {
      scene.hidden = i !== index && (reducedMotion.matches || i !== previous);
      scene.style.zIndex = i === index ? '1' : '0';
      projectButtons[i].setAttribute('aria-pressed', String(i === index));
    });
    position.textContent = `${String(index + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    caption.textContent = project.copy;
    projectLink.href = project.href;
    projectLink.textContent = `${displayName} →`;
    const zewnetrzny = project.href.startsWith('http');
    projectLink.target = zewnetrzny ? '_blank' : '';
    projectLink.rel = zewnetrzny ? 'noopener noreferrer' : '';
    render(reducedMotion.matches ? 1 : 0, true);
    const video = currentVideo();
    if (video && video.preload === 'none') video.preload = 'metadata';
    if (!reducedMotion.matches) {
      startAfterCut = true;
      const direction = index > previous ? 1 : -1;
      cut = next.animate([
        {opacity:0,translate:`${direction * 12}px 0`,scale:'.995'},
        {opacity:1,translate:'0 0',scale:'1'}
      ], {duration:440,easing});
      cut.onfinish = () => {
        cut = null;
        scenes[previous].hidden = true;
        const requested = queuedIndex;
        queuedIndex = undefined;
        const shouldPlay = startAfterCut;
        startAfterCut = false;
        if (requested !== undefined && requested !== active) select(requested);
        else if (shouldPlay) play();
        else playhead();
      };
    }
    playhead();
  }
  for (const video of stage.querySelectorAll('video')) {
    on(video, 'loadedmetadata', () => {
      if (video === currentVideo()) render(progress, !playing);
    });
    on(video, 'ended', () => {
      if (video === currentVideo()) { pause(); render(1); scheduleNext(); }
    });
  }
  projectButtons.forEach((button, index) => {
    on(button, 'click', event => {
      select(index);
      if (event.detail && stage.getBoundingClientRect().top < 0) {
        reel.scrollIntoView({block:'start', behavior:'instant'});
      }
    });
    on(button, 'keydown', event => {
      const delta = {ArrowLeft:-1,ArrowRight:1}[event.key];
      if (!delta) return;
      event.preventDefault();
      const target = (index + delta + scenes.length) % scenes.length;
      select(target);
      projectButtons[target].focus();
    });
  });
  on(reel.querySelector('#previous-scene'), 'click', () => select(((queuedIndex ?? active) - 1 + scenes.length) % scenes.length));
  on(reel.querySelector('#next-scene'), 'click', () => select(((queuedIndex ?? active) + 1) % scenes.length));
  on(playback, 'click', () => {
    if (cut) { startAfterCut = !startAfterCut; playhead(); }
    else if (playing) { auto = false; clearTimeout(advance); pause(); }
    else { auto = true; play(); }
  });
  on(scrubber, 'input', () => { auto = false; clearTimeout(advance); startAfterCut = false; pause(); render(Number(scrubber.value) / 1000, true); playhead(); });
  on(reducedMotion, 'change', () => {
    if (reducedMotion.matches) {
      pause();
      cut?.cancel();
      cut = null;
      startAfterCut = false;
      const requested = queuedIndex;
      queuedIndex = undefined;
      if (requested !== undefined) select(requested);
      scenes.forEach((scene, i) => { scene.hidden = i !== active; });
      render(1, true);
    }
    playhead();
  });
  on(document, 'visibilitychange', () => {
    if (document.hidden) { clearTimeout(advance); if (playing) pause(); }
    else if (auto && inView && !cut) progress === 1 ? scheduleNext() : play();
  });
  render(reducedMotion.matches ? 1 : 0);
  playhead();
  // Gra tylko, gdy reel jest na ekranie; po powrocie wraca do autoodtwarzania.
  const opening = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!inView) { clearTimeout(advance); if (playing) pause(); return; }
    if (auto && !cut) progress === 1 ? scheduleNext() : play();
  }, {threshold:.38});
  opening.observe(stage);
  return () => {
    listeners.abort();
    clearTimeout(advance);
    opening.disconnect();
    cut?.cancel();
    pause();
  };
}
