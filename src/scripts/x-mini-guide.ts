import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const guide = document.querySelector<HTMLElement>('.player-guide')!;
const scene = guide.querySelector<HTMLElement>('.scene-layout')!;
const examples = [...scene.querySelectorAll<HTMLButtonElement>('.scene-list button')];
const art = scene.querySelector<HTMLElement>('.scene-art')!;

gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
let reveal: gsap.core.Tween | undefined;
motion.add('(prefers-reduced-motion: no-preference)', () => {
  // Match the post's dimensions, then detach the clip as the scene enters view.
  if (scene.dataset.scene === '0') {
    reveal = gsap.from(scene.querySelector('.floating'), {
      xPercent: -51, yPercent: -34, scale: 1.28, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: art, start: 'top 89%', end: 'center 70%', scrub: true },
    });
  }
  for (const block of guide.querySelectorAll('section')) {
    ScrollTrigger.create({
      trigger: block, start: 'top 94%', once: true,
      onEnter: () => {
        gsap.from(block.querySelector('h2'), { y: 8, opacity: .8, duration: .4, ease: 'power2.out' });
      },
    });
  }
  return () => { reveal = undefined; };
});

examples.forEach((example, index) => {
  example.addEventListener('click', () => {
    reveal?.scrollTrigger?.kill(false);
    gsap.set(art.querySelector('.floating'), { clearProps: 'transform' });
    reveal = undefined;
    scene.dataset.scene = String(index);
    examples.forEach(item => item.setAttribute('aria-pressed', String(item === example)));
    if (art.getBoundingClientRect().top < 50 && matchMedia('(max-width: 900px)').matches) {
      art.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });
});

const chapters = [...guide.querySelectorAll<HTMLAnchorElement>('.chapters a:not(:last-child)')];
const sections = chapters.map(link => guide.querySelector(link.hash)!);
let previous = -1;
function markChapter(state: ScrollTrigger) {
  // A short last section can never reach the sticky nav on tall screens.
  const active = state.progress === 1 ? sections.length - 1 :
    sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .25).length - 1;
  if (previous === active) return;
  previous = active;
  chapters.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
ScrollTrigger.create({
  trigger: guide, start: 'top 25%', end: 'max',
  onUpdate: markChapter, onRefresh: markChapter,
});
for (const item of guide.querySelectorAll('details')) {
  item.addEventListener('toggle', () => ScrollTrigger.refresh());
}
