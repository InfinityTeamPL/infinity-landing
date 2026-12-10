import { createFleetPreview } from "./fleet";

const reelProjects = {
  agri: {duration:30000, beats:[], href:'https://agripol.xyz', copy:'Film produktu AgriClaw: zaznaczasz pole, agent co kilka dni ogląda je z satelity, a rano rolnik dostaje w telefonie konkretną radę z uzasadnieniem.'},
  invopay: {duration:6500, beats:[.10,.21,.33,.45,.56,.67,.79], href:'https://invopay.pl', copy:'Dokumenty trafiają kolejno do paczek faktur, wypłat i podatków. Faktura z nowym rachunkiem dostawcy czeka osobno na sprawdzenie.'},
  requests: {duration:7600, beats:[0,.16,.42,.61,.87], href:'https://zlecmi.to', copy:'W przykładowej rozmowie Ada dopytuje o miejsce i termin naprawy, a potem przechodzi do ustalenia budżetu.'},
  jasiel: {duration:6200, beats:[.05,.23,.47,.63], href:'#realizacje', copy:'Demo dla przewoźników na danych przykładowych: system sygnalizuje tankowanie 382 l przy baku 300 l, a obok mapa odtwarza trasy z dema GPS. U PGZK-Jasiel produkcyjnie działa analiza przychodów z kursów.'},
  wave: {duration:6400, beats:[.1,.42], href:'https://www.asystenciglosowi.xyz', copy:'Tomek obsługuje pytania o połączenia, bilety i zgłoszenia. Obok oryginalnego ekranu pokazujemy przykładową rozmowę.'},
  cloud: {duration:60000, beats:[], href:'https://clawlabs.pro', copy:'Film produktu ClawLabs: opisujesz agenta, platforma stawia mu serwer w chmurze UE i od razu można z nim pracować.'},
  hr: {duration:35000, beats:[], href:'https://superkadrowa.pl', copy:'Film produktu Superkadrowa.pl: Janina przygotowuje dokumenty kadrowe, sprawdza faktury i odpowiada z odwołaniem do konkretnego przepisu.'}
};

export function mountProjectShowcase(reel) {
  const fleetPreview = createFleetPreview(reel);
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
  const fieldAnalysis = reel.querySelector('.agri-analysis');
  const fieldScanner = reel.querySelector('.agri-scan');
  const wave = reel.querySelector('.waveform');
  const callState = reel.querySelector('#call-state');
  const invoiceFormat = new Intl.NumberFormat('pl-PL', {style:'currency',currency:'PLN'});
  const packs = [...reel.querySelectorAll('[data-package]')].map(pack => ({
    rows:[...pack.querySelectorAll('[data-cents]')], total:pack.querySelector('[data-pack-total]')
  }));
  const adaViewport = reel.querySelector('.ada-viewport');
  const adaThread = reel.querySelector('.ada-thread');
  const adaTyping = reel.querySelector('.ada-typing');
  const adaIdle = reel.querySelector('.ada-idle');
  const adaSteps = [...reel.querySelectorAll('.ada-steps li')];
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
  let lastAdaMessage = -1;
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
  const sceneSteps = scenes.map(scene => [...scene.querySelectorAll('[data-step]')]);
  wave.replaceChildren();
  const waveBars = Array.from({length:34}, () => wave.appendChild(document.createElement('i')));
  const current = () => reelProjects[scenes[active].dataset.scene];
  const currentVideo = () => scenes[active].querySelector('video');
  function render(value, seekVideo = false) {
    progress = bounds(value);
    scrubber.value = Math.round(progress * 1000);
    scrubber.style.setProperty('--reel-progress', `${progress * 100}%`);
    const project = scenes[active].dataset.scene;
    const {beats, duration} = current();
    scrubber.setAttribute('aria-valuetext', `${(progress * duration / 1000).toFixed(1).replace('.', ',')} s`);
    sceneSteps[active].forEach(element => {
      const ready = String(progress >= beats[Number(element.dataset.step)]);
      if (element.dataset.ready !== ready) element.dataset.ready = ready;
    });
    if (project === 'agri' && fieldAnalysis && fieldScanner) {
      const reveal = bounds((progress - .07) / .56);
      const clip = 100 * (1 - reveal);
      fieldAnalysis.style.clipPath = `inset(0 ${clip}% 0 0)`;
      fieldScanner.style.left = `${100 - clip}%`;
      fieldScanner.style.opacity = reveal === 0 || reveal === 1 ? '0' : '1';
    }
    if (project === 'invopay') {
      packs.forEach(({ rows, total }) => {
        const cents = rows.reduce((sum, row) => sum + (row.dataset.ready === 'true' ? Number(row.dataset.cents) : 0), 0);
        const formatted = invoiceFormat.format(cents / 100);
        if (total.textContent !== formatted) total.textContent = formatted;
        rows.forEach(row => {
          const age = (progress - beats[Number(row.dataset.step)]) * duration;
          const arriving = age >= 0 && age < 480;
          if (arriving !== row.hasAttribute('data-arriving')) row.toggleAttribute('data-arriving', arriving);
        });
      });
    }
    if (project === 'requests') {
      const visible = beats.filter(beat => progress >= beat).length;
      const typing = (progress >= .25 && progress < beats[2]) || (progress >= .71 && progress < beats[4]);
      adaTyping.hidden = !typing;
      adaIdle.hidden = typing;
      const currentStep = visible < 3 ? 0 : visible < 4 ? 1 : visible < 5 ? 2 : 3;
      adaSteps.forEach((step, index) => {
        if ((index === currentStep) !== step.hasAttribute('data-current')) step.toggleAttribute('data-current', index === currentStep);
      });
      if (visible !== lastAdaMessage || seekVideo) {
        const last = adaThread.children[visible - 1];
        adaViewport.scrollTo({top:last ? last.offsetTop + last.offsetHeight - adaViewport.clientHeight + 8 : 0, behavior:playing ? 'smooth' : 'instant'});
        lastAdaMessage = visible;
      }
    }
    if (project === 'jasiel') fleetPreview.draw(progress);
    if (project === 'wave') {
      const phase = progress < .1 ? 'Przychodzące połączenie' : progress < .42 ? 'Mówi klient' : progress < .76 ? 'Mówi Tomek' : 'Sprawdzenie połączenia';
      if (callState.textContent !== phase) callState.textContent = phase;
      const speaking = progress >= .1 && progress < .76;
      waveBars.forEach((bar, i) => {
        const envelope = Math.sin(i / (waveBars.length - 1) * Math.PI);
        const sample = Math.abs(Math.sin(i * 1.7 + progress * 37) * Math.sin(i * .49 - progress * 62));
        bar.style.transform = `scaleY(${speaking ? .12 + .87 * envelope * sample : .12})`;
      });
    }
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
    cancelAnimationFrame(frame);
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
    const session = ++playSession;
    const video = currentVideo();
    if (video) video.play().catch(() => {
      if (session === playSession) {
        pause();
        render(1, true);
        playhead();
      }
    });
    const {duration} = current();
    const start = performance.now() - progress * duration;
    function tick(now) {
      if (!video) render((now - start) / duration);
      else if (video.readyState >= 2) render(video.currentTime / video.duration);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else {
        pause();
        render(1, true);
        scheduleNext();
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function select(index) {
    clearTimeout(advance);
    if (cut) { queuedIndex = index; return; }
    if (index === active) return;
    pause();
    const previous = active;
    active = index;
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
    fleetPreview.dispose();
  };
}
