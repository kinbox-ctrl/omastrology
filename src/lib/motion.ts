/** All scroll and pointer animation. Skipped entirely when the visitor prefers reduced motion. */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export function startMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const lenis = new Lenis({ anchors: true, lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'progress' }));
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // The horizontal journey is set up first so later triggers account for its pinned height.
  const track = document.querySelector<HTMLElement>('[data-journey]');
  if (track) {
    gsap.matchMedia().add('(min-width: 900px) and (min-height: 600px)', () => {
      const section = track.closest<HTMLElement>('section')!;
      section.classList.add('pinned');
      const distance = () => track.scrollWidth - track.parentElement!.clientWidth;
      gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      return () => section.classList.remove('pinned');
    });
  }

  // Headings rise line by line out of a mask.
  const introDelay = document.documentElement.classList.contains('intro') ? 1.7 : 0.15;
  document.querySelectorAll<HTMLElement>('main h1, main h2, .closer h2').forEach((heading) => {
    if (heading.closest('#kresult, .reveal')) return;
    SplitText.create(heading, {
      type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: 0.12,
        delay: heading.tagName === 'H1' ? introDelay : 0,
        scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
      }),
    });
  });

  const below = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => el.getBoundingClientRect().top > innerHeight);
  gsap.set(below, { opacity: 0, y: 40 });
  ScrollTrigger.batch(below, {
    start: 'top 90%',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', overwrite: true, clearProps: 'transform' }),
  });

  // Portraits open like a curtain.
  gsap.utils.toArray<HTMLElement>('[data-curtain]').forEach((el) => {
    gsap.from(el.querySelector('img'), {
      clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'power4.inOut',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true },
    });
  });

  gsap.to('.mandala', { rotation: 120, ease: 'none', scrollTrigger: { trigger: '.closer', start: 'top bottom', end: 'bottom top', scrub: 1 } });

}
