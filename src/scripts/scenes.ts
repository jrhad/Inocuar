const pinnedPreference = window.matchMedia('(min-width: 1024px) and (min-height: 700px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

const hero = document.querySelector<HTMLElement>('[data-cinematic-hero]');
const heroStage = hero?.querySelector<HTMLElement>('[data-cinematic-stage]');
const heroWindow = hero?.querySelector<HTMLElement>('[data-cinematic-window]');
const heroCopy = hero?.querySelector<HTMLElement>('.cinematic-copy');
const heroImage = hero?.querySelector<HTMLElement>('.hero-image');

const scene = document.querySelector<HTMLElement>('[data-horizontal-scene]');
const sticky = scene?.querySelector<HTMLElement>('[data-horizontal-sticky]');
const viewport = scene?.querySelector<HTMLElement>('[data-horizontal-viewport]');
const track = scene?.querySelector<HTMLElement>('[data-horizontal-track]');
const previous = scene?.querySelector<HTMLButtonElement>('[data-horizontal-prev]');
const next = scene?.querySelector<HTMLButtonElement>('[data-horizontal-next]');
const count = scene?.querySelector<HTMLElement>('[data-horizontal-count]');
const progress = scene?.querySelector<HTMLProgressElement>('[data-horizontal-progress]');
const cards = Array.from(track?.querySelectorAll<HTMLElement>('[data-service-card]') ?? []);

let heroTravel = 0;
let railTravel = 0;
let railOffset = 0;
let positions: number[] = [];
let scheduled = false;

function clamp(value: number, maximum: number) {
  return Math.max(0, Math.min(value, maximum));
}

function presentRail(offset: number) {
  railOffset = clamp(offset, railTravel);
  if (progress) progress.value = railTravel ? railOffset / railTravel : 0;
  if (previous) previous.disabled = railOffset <= 2;
  if (next) next.disabled = railOffset >= railTravel - 2;

  if (!count || !cards.length) return;
  const index = railOffset >= railTravel - 2 && railTravel > 0
    ? cards.length - 1
    : positions.reduce((nearest, position, current) => Math.abs(position - railOffset) < Math.abs(positions[nearest] - railOffset) ? current : nearest, 0);
  const label = `${String(index + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  if (count.textContent !== label) count.textContent = label;
}

function updateScenes() {
  scheduled = false;

  if (hero && heroStage && heroWindow && heroCopy && hero.classList.contains('is-cinematic')) {
    const top = Number.parseFloat(getComputedStyle(heroStage).top);
    const travel = clamp(top - hero.getBoundingClientRect().top, heroTravel);
    const fraction = heroTravel ? travel / heroTravel : 0;
    const leftInset = 34 * (1 - fraction);
    const softEdge = leftInset > 0 ? 12 : 0;
    const mask = `linear-gradient(to right, transparent ${leftInset}%, black ${leftInset + softEdge}%)`;
    heroWindow.style.clipPath = 'inset(0 round 6rem 1.5rem 1.5rem 1.5rem)';
    heroWindow.style.webkitMaskImage = mask;
    heroWindow.style.maskImage = mask;
    if (heroImage) {
      // Keep a soft blend while revealing; reduce it once fully deployed so the image reads clearly.
      const imageFade = 4 + (1 - fraction) * 12;
      const imageMask = `linear-gradient(to right, transparent 0%, #000 ${imageFade}%)`;
      heroImage.style.webkitMaskImage = imageMask;
      heroImage.style.maskImage = imageMask;
    }
    heroCopy.style.transform = `translateY(${-22 * fraction}px)`;
  }

  if (scene && sticky && viewport && track) {
    if (scene.classList.contains('is-pinned')) {
      // Focusing an off-screen card can scroll even an overflow-hidden viewport.
      // The vertical page position is the single source of progress in this mode.
      if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;
      const top = Number.parseFloat(getComputedStyle(sticky).top);
      const offset = clamp(top - scene.getBoundingClientRect().top, railTravel);
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      presentRail(offset);
    } else {
      presentRail(viewport.scrollLeft);
    }
  }
}

function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateScenes);
}

function configureScenes() {
  if (hero && heroStage && heroWindow && heroCopy) {
    hero.classList.toggle('is-cinematic', pinnedPreference.matches);

    if (pinnedPreference.matches) {
      heroTravel = Math.round(window.innerHeight * 0.5);
      hero.style.setProperty('--cinematic-travel', `${heroTravel}px`);
    } else {
      hero.style.removeProperty('--cinematic-travel');
      heroWindow.style.removeProperty('clip-path');
      heroWindow.style.removeProperty('-webkit-mask-image');
      heroWindow.style.removeProperty('mask-image');
      heroImage?.style.removeProperty('-webkit-mask-image');
      heroImage?.style.removeProperty('mask-image');
      heroCopy.style.removeProperty('transform');
    }
  }

  if (scene && sticky && viewport && track && cards.length) {
    const wasPinned = scene.classList.contains('is-pinned');
    scene.classList.toggle('is-pinned', pinnedPreference.matches);
    const stickyTop = Number.parseFloat(getComputedStyle(sticky).top);
    const pinned = pinnedPreference.matches && sticky.offsetHeight <= window.innerHeight - stickyTop + 1;
    scene.classList.toggle('is-pinned', pinned);

    if (!pinned) {
      scene.style.removeProperty('height');
      track.style.removeProperty('transform');
      if (wasPinned) viewport.scrollLeft = railOffset;
    } else if (!wasPinned) {
      viewport.scrollLeft = 0;
    }

    railTravel = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const firstOffset = cards[0].offsetLeft;
    positions = cards.map((card) => clamp(card.offsetLeft - firstOffset, railTravel));

    if (pinned) scene.style.height = `${sticky.offsetHeight + railTravel}px`;
    updateScenes();
  }

  scheduleUpdate();
}

function goToOffset(offset: number, instantly = false) {
  if (!scene || !sticky || !viewport) return;
  const target = clamp(offset, railTravel);
  const behavior = instantly || motionPreference.matches ? 'instant' : 'smooth';

  if (scene.classList.contains('is-pinned')) {
    const top = Number.parseFloat(getComputedStyle(sticky).top);
    const start = window.scrollY + scene.getBoundingClientRect().top - top;
    window.scrollTo({ top: start + target, behavior });
  } else {
    viewport.scrollTo({ left: target, behavior });
  }
}

function moveRail(direction: -1 | 1) {
  const destinations = direction === 1 ? positions : [...positions].reverse();
  const target = destinations.find((position) => direction === 1 ? position > railOffset + 2 : position < railOffset - 2);
  goToOffset(target ?? (direction === 1 ? railTravel : 0));
}

if (scene && viewport && track) {
  previous?.addEventListener('click', () => moveRail(-1));
  next?.addEventListener('click', () => moveRail(1));
  viewport.addEventListener('scroll', scheduleUpdate, { passive: true });
  viewport.addEventListener('keydown', (event) => {
    if (event.target !== viewport) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveRail(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      goToOffset(event.key === 'Home' ? 0 : railTravel);
    }
  });

  track.addEventListener('focusin', (event) => {
    if (!scene.classList.contains('is-pinned') || !(event.target instanceof HTMLElement)) return;
    const card = event.target.closest<HTMLElement>('[data-service-card]');
    if (!card) return;

    const logicalLeft = card.offsetLeft - railOffset;
    const logicalRight = logicalLeft + card.offsetWidth;
    if (logicalLeft < 0 || logicalRight > viewport.clientWidth || viewport.scrollLeft !== 0) {
      goToOffset(positions[cards.indexOf(card)], true);
    }
    viewport.scrollLeft = 0;
    scheduleUpdate();
  });
}

if (hero || scene) {
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', configureScenes);
  pinnedPreference.addEventListener('change', configureScenes);
  document.fonts.ready.then(configureScenes);
  configureScenes();
}
