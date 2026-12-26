'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Page-wide entrances and scroll movement. Content is visible by default; GSAP only animates from. */
export default function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const split = new SplitText('.hero-title .line', { type: 'chars', aria: 'none' });
      gsap.timeline({ delay: 0.75, defaults: { ease: 'power4.out' } })
        .from(split.chars, { yPercent: 60, opacity: 0, duration: 0.8, stagger: 0.022 })
        .fromTo('.stroke path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, '-=0.3')
        .from('.hero .lead, .hero .actions > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.35)
        .from('.hero-phones .phone', { y: 90, opacity: 0, duration: 1, stagger: 0.12 }, 0.25);

      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.drift) / 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      });

      // An observer, not scroll positions, so anchor jumps and late layout can never leave text hidden.
      const rise = gsap.utils.toArray<HTMLElement>('[data-rise]');
      gsap.set(rise, { y: 28, opacity: 0 });
      const io = new IntersectionObserver((entries) => {
        // Anything already scrolled past appears at once; only what is on screen gets the staggered entrance.
        const passed = entries.filter((e) => e.boundingClientRect.bottom < 0).map((e) => e.target);
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        [...passed, ...seen].forEach((el) => io.unobserve(el));
        if (passed.length) gsap.set(passed, { y: 0, opacity: 1 });
        if (seen.length) gsap.to(seen, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.07 });
      }, { rootMargin: '0px 0px -6% 0px' });
      rise.forEach((el) => io.observe(el));

      gsap.from('.film-frame', { scale: 0.86, ease: 'none', scrollTrigger: { trigger: '.film', start: 'top bottom', end: 'center center', scrub: true } });
      gsap.from('.credit a', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
      return () => { io.disconnect(); split.revert(); };
    });
  }, { scope: root });
  return <div ref={root}>{children}</div>;
}
