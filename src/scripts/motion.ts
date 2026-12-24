import { stagger, waapi } from 'animejs';
import type { WAAPIAnimation, WAAPIAnimationParams } from 'animejs';

const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
const desktopEntrance = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
const canPlayDesktop = () => desktopEntrance.matches && 'animate' in Element.prototype;

if (motionPreference.matches) {
  const ease = getComputedStyle(document.documentElement).getPropertyValue('--ease').trim();
  const playing = new Set<WAAPIAnimation>();

  function play(targets: HTMLElement[], parameters: WAAPIAnimationParams) {
    if (!targets.length) return;

    const animation = waapi.animate(targets, { ease, ...parameters });
    playing.add(animation);
    animation.then(() => playing.delete(animation));
  }

  if (canPlayDesktop()) {
    const introLines = Array.from(document.querySelectorAll<HTMLElement>('[data-intro-line]'));
    play(introLines, {
      transform: ['translateY(105%)', 'translateY(0)'],
      opacity: [0.3, 1],
      duration: 940,
      delay: stagger(105, { start: 90 }),
    });

    play(Array.from(document.querySelectorAll<HTMLElement>('[data-intro]')), {
      transform: ['translateY(20px)', 'translateY(0)'],
      opacity: [0, 1],
      duration: 720,
      delay: stagger(95, { start: 270 }),
    });

    const heroFrame = document.querySelector<HTMLElement>('[data-intro-media]');
    const heroImage = heroFrame?.querySelector<HTMLElement>('.hero-image');
    const heroOrbit = document.querySelector<HTMLElement>('.hero-orbit');
    const heroCaption = document.querySelector<HTMLElement>('[data-intro-caption]');

    if (heroFrame && heroImage && heroOrbit && heroCaption) {
      play([heroFrame], {
        clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'],
        duration: 1120,
        delay: 100,
      });
      play([heroImage], {
        transform: ['scale(1.12)', 'scale(1)'],
        duration: 1440,
        delay: 100,
      });
      play([heroOrbit], {
        transform: ['rotate(-27deg) scale(.88)', 'rotate(-18deg) scale(1)'],
        opacity: [0, 1],
        duration: 1150,
        delay: 80,
      });
      play([heroCaption], {
        transform: ['translateY(12px)', 'translateY(0)'],
        opacity: [0, 1],
        duration: 520,
        delay: 680,
      });
    }
  } else {
    document.documentElement.dataset.softIntro = '';
    const heroImage = document.querySelector<HTMLImageElement>('[data-intro-media] .hero-image');
    if (heroImage) {
      const revealPhoto = () => { heroImage.dataset.heroImageReady = ''; };
      if (heroImage.complete && heroImage.naturalWidth > 0) revealPhoto();
      else heroImage.addEventListener('load', revealPhoto, { once: true });
    }
  }

  const pending = new Map<HTMLElement, HTMLElement[]>();

  function reveal(group: HTMLElement, offset = 0) {
    const items = pending.get(group);
    if (!items) return;

    pending.delete(group);
    if (!canPlayDesktop()) {
      items.forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${Math.min(offset, 80) + index * 35}ms`);
        item.dataset.softReveal = '';
      });
      return;
    }

    play(items, {
      transform: ['translateY(20px)', 'translateY(0)'],
      opacity: [0.55, 1],
      duration: 830,
      delay: stagger(90, { start: offset }),
    });

    const media = group.querySelector<HTMLElement>('[data-reveal-media]');
    if (media) {
      play([media], {
        clipPath: ['inset(7% 0 7% 0)', 'inset(0 0 0 0)'],
        duration: 950,
        delay: offset,
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      let visibleIndex = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const group = entry.target as HTMLElement;
        reveal(group, Math.min(visibleIndex * 80, 160));
        visibleIndex += 1;
        observer.unobserve(group);
      }
    }, { threshold: 0.12 });

    for (const group of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      const bounds = group.getBoundingClientRect();
      if (bounds.bottom <= 0) continue;

      const children = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal-item]'));
      const items = children.length ? children : [group];
      pending.set(group, items);

      observer.observe(group);
      group.addEventListener('focusin', () => reveal(group), { once: true });
    }

    motionPreference.addEventListener('change', (event) => {
      if (event.matches) return;
      observer.disconnect();
      pending.clear();
    });
  }

  function finishDesktopMotion(event: MediaQueryListEvent) {
    if (event.matches) return;
    for (const animation of playing) animation.complete();
    playing.clear();
  }

  desktopEntrance.addEventListener('change', finishDesktopMotion);
  motionPreference.addEventListener('change', finishDesktopMotion);
}
