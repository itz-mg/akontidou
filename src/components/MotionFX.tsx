import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * cv3-level motion layer for the Shady Side composition:
 * Lenis smooth scroll, kinetic letter headlines, pinned horizontal journey,
 * parallax spirographs/photos, velocity marquee, magnetic buttons, tilt+shine
 * cards, counters, colour-morphing sections, cursor ring, scroll progress.
 * Everything is skipped under prefers-reduced-motion.
 */
export function MotionFX() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const desktop = window.matchMedia('(min-width: 1001px)').matches;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // scroll progress bar + cursor ring
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    if (fine) document.body.appendChild(ring);

    const cleanups: Array<() => void> = [];
    if (fine) {
      const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
      const ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
      const move = (e: MouseEvent) => { rx(e.clientX); ry(e.clientY); };
      const over = (e: MouseEvent) => {
        const hit = (e.target as HTMLElement).closest('a,button,.flip-card,.teacher-slide');
        ring.classList.toggle('is-hover', !!hit);
      };
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseover', over);
      cleanups.push(() => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseover', over);
      });
    }

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
      ScrollTrigger.create({
        start: 80, end: 'max',
        toggleClass: { targets: document.body, className: 'is-scrolled' },
      });

      /* ---------- hero: kinetic letters, clip reveal, parallax ---------- */
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .from('.greeting-pill', { y: -30, opacity: 0, rotate: -6, duration: 0.7 }, 0)
        .from('.ssa-hero__eyebrow', { y: 24, opacity: 0, letterSpacing: '0.6em', duration: 0.9 }, 0.05)
        .from('.shout--hero .shout__char', {
          yPercent: 130, rotate: 10, opacity: 0, duration: 1.05, stagger: 0.045,
        }, 0.15)
        .from('.ssa-hero__media', {
          clipPath: 'inset(100% 4% 0% 4%)', duration: 1.2, ease: 'power4.inOut',
        }, 0.45)
        .from('.ssa-hero__media > img', { scale: 1.35, duration: 1.6, ease: 'power3.out' }, 0.45)
        .from('.ssa-hero__lead', { x: 90, opacity: 0, duration: 0.8 }, 1.05)
        .from('.orbit-badge', { scale: 0, rotate: -120, duration: 0.9, ease: 'elastic.out(1,0.55)' }, 1.1)
        .from('.float-chip', {
          scale: 0, opacity: 0, rotate: -20, duration: 0.7,
          stagger: 0.09, ease: 'back.out(2.2)',
        }, 0.9);

      gsap.to('.ssa-hero__media > img', {
        yPercent: 14, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.shout--hero', {
        yPercent: -55, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.utils.toArray<HTMLElement>('.float-chip').forEach((chip, i) => {
        gsap.to(chip, {
          y: i % 2 ? -16 : 16, rotate: i % 2 ? 6 : -6,
          duration: 2.2 + i * 0.35, yoyo: true, repeat: -1, ease: 'sine.inOut',
        });
        gsap.to(chip, {
          yPercent: -160 - i * 40, ease: 'none',
          scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      });

      /* ---------- spirographs draw/rotate on scroll, everywhere ---------- */
      gsap.utils.toArray<SVGSVGElement>('.spiro').forEach((spiro, i) => {
        gsap.fromTo(spiro, { rotate: i % 2 ? 40 : -40, scale: 0.82 }, {
          rotate: i % 2 ? -160 : 160, scale: 1.08, ease: 'none',
          scrollTrigger: { trigger: spiro, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });

      /* ---------- velocity marquee ticker ---------- */
      const track = document.querySelector<HTMLElement>('.ticker__track');
      if (track) {
        track.style.animation = 'none';
        const loop = gsap.to(track, { xPercent: -50, duration: 18, ease: 'none', repeat: -1 });
        ScrollTrigger.create({
          start: 0, end: 'max',
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-4, 4, self.getVelocity() / -350);
            gsap.to(loop, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
            gsap.to(track, { skewX: v * -2.2, duration: 0.3, overwrite: 'auto' });
          },
        });
      }

      /* ---------- counters ---------- */
      gsap.utils.toArray<HTMLElement>('.stat__num').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target, duration: 1.6, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.n)); },
        });
      });
      gsap.from('.stat', {
        y: 70, opacity: 0, rotate: -2, stagger: 0.12, duration: 0.9, ease: 'power4.out',
        scrollTrigger: { trigger: '.stats-strip', start: 'top 85%', once: true },
      });

      /* ---------- story chapters: clip reveals + counter-parallax ---------- */
      gsap.utils.toArray<HTMLElement>('.story-row').forEach((row) => {
        const photo = row.querySelector('.story-row__photo');
        const word = row.querySelector('.story-row__word');
        const lead = row.querySelector('.story-row__lead');
        const payoff = row.querySelector('.serif-payoff');
        gsap.from(photo, {
          clipPath: 'inset(0 0 100% 0)', scale: 1.18, duration: 1.25, ease: 'power4.inOut',
          scrollTrigger: { trigger: row, start: 'top 72%', once: true },
        });
        gsap.from([lead, payoff], {
          y: 80, opacity: 0, stagger: 0.16, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: row, start: 'top 68%', once: true },
        });
        gsap.to(photo, {
          y: -70, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.fromTo(word, { x: -70, rotate: -14 }, {
          x: 40, rotate: 4, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      /* marker highlights sweep in */
      gsap.utils.toArray<HTMLElement>('.hl').forEach((hl) => {
        gsap.fromTo(hl, { backgroundSize: '0% 100%' }, {
          backgroundSize: '100% 100%', ease: 'none',
          scrollTrigger: { trigger: hl, start: 'top 88%', end: 'top 55%', scrub: true },
        });
      });

      /* ---------- section shout headlines ---------- */
      gsap.utils.toArray<HTMLElement>('.shout--section, .shout--panel, .shout--cta').forEach((h) => {
        gsap.from(h, {
          y: 110, opacity: 0, skewY: 3, duration: 1.1, ease: 'power4.out',
          scrollTrigger: { trigger: h, start: 'top 86%', once: true },
        });
      });

      /* ---------- journey: pinned horizontal scroll (desktop) ---------- */
      const grid = document.querySelector<HTMLElement>('.flip-grid');
      if (grid && desktop) {
        const distance = () => Math.max(0, grid.scrollWidth - window.innerWidth + 120);
        gsap.to(grid, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: '.journey', start: 'top top', end: () => `+=${distance() + 500}`,
            pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          },
        });
        gsap.from('.flip-card', {
          rotateY: 24, y: 90, stagger: 0.15, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.journey', start: 'top 70%', once: true },
        });
      } else if (grid) {
        gsap.from('.flip-card', {
          y: 110, opacity: 0, rotate: -2, stagger: 0.16, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: grid, start: 'top 82%', once: true },
        });
      }
      /* journey background colour-morphs while pinned */
      gsap.to('.journey', {
        backgroundColor: '#ffe9a8', ease: 'none',
        scrollTrigger: { trigger: '.journey', start: 'top 60%', end: 'bottom top', scrub: true },
      });

      /* ---------- signature panel: pinned scale-in + media parallax ---------- */
      gsap.from('.signature__panel', {
        scale: 0.88, rotate: -1.6, y: 90, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.signature__panel', start: 'top 85%', once: true },
      });
      gsap.to('.signature__media img', {
        yPercent: 10, scale: 1.14, ease: 'none',
        scrollTrigger: { trigger: '.signature__panel', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('.trio__item', {
        y: 90, opacity: 0, stagger: 0.16, duration: 1, ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '.trio', start: 'top 84%', once: true },
      });
      gsap.utils.toArray<HTMLElement>('.trio__icon').forEach((icon, i) => {
        gsap.to(icon, {
          rotate: i % 2 ? -8 : 8, y: -10, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut',
        });
      });

      /* ---------- programmes + values + teachers reveals ---------- */
      gsap.from('.programme-panel', {
        y: 120, opacity: 0, rotate: (i: number) => (i ? 2.5 : -2.5),
        stagger: 0.18, duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: '.programme-panels', start: 'top 84%', once: true },
      });
      gsap.from('.programme-panel li', {
        x: -34, opacity: 0, stagger: 0.07, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.programme-panels', start: 'top 70%', once: true },
      });
      gsap.to('.teachers-ssa', {
        backgroundColor: '#d7f5ec', ease: 'none',
        scrollTrigger: { trigger: '.teachers-ssa', start: 'top 70%', end: 'center center', scrub: true },
      });
      gsap.from('.teacher-slide', {
        y: 130, opacity: 0, rotate: 3, stagger: 0.13, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: '.teacher-slider', start: 'top 86%', once: true },
      });
      gsap.utils.toArray<HTMLElement>('.value-row').forEach((row) => {
        gsap.from(row, {
          clipPath: 'inset(0 100% 0 0)', duration: 1.15, ease: 'power4.inOut',
          scrollTrigger: { trigger: row, start: 'top 84%', once: true },
        });
        gsap.fromTo(row.querySelector('img'), { scale: 1.22, y: -26 }, {
          scale: 1.05, y: 26, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      gsap.from('.moments-ssa blockquote', {
        y: 80, opacity: 0, rotate: (i: number) => (i ? 2 : -2),
        stagger: 0.16, duration: 1, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.moments-ssa', start: 'top 86%', once: true },
      });

      /* ---------- CTA finale ---------- */
      gsap.from('.shout--cta .shout__line', {
        x: (i: number) => (i % 2 ? 160 : -160), opacity: 0, stagger: 0.14,
        duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: '.cta-ssa', start: 'top 72%', once: true },
      });
      gsap.to('.spiro--cta', {
        scale: 1.35, ease: 'none',
        scrollTrigger: { trigger: '.cta-ssa', start: 'top bottom', end: 'bottom top', scrub: true },
      });

      /* ---------- inner pages: hero + cards ---------- */
      gsap.from('.page-hero h1', {
        y: 90, opacity: 0, skewY: 2, duration: 1, ease: 'power4.out',
      });
      gsap.utils.toArray<HTMLElement>('.teacher-card,.pillar,.step,.audience,.faq-item').forEach((card) => {
        gsap.from(card, {
          y: 70, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        });
      });
    });

    /* magnetic buttons + tilt/shine cards (pointer only) */
    if (fine) {
      document.querySelectorAll<HTMLElement>('.btn-roll,.orbit-badge,.cta-ssa__phone').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.32);
          yTo((e.clientY - r.top - r.height / 2) * 0.32);
        };
        const onLeave = () => { xTo(0); yTo(0); };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
      document.querySelectorAll<HTMLElement>('.programme-panel,.moments-ssa blockquote,.stat').forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--mx', `${px * 100}%`);
          el.style.setProperty('--my', `${py * 100}%`);
          gsap.to(el, {
            rotateY: (px - 0.5) * 9, rotateX: (0.5 - py) * 9,
            transformPerspective: 900, duration: 0.45, ease: 'power2.out',
          });
        };
        const onLeave = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' });
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      window.clearTimeout(refresh);
      cleanups.forEach((fn) => fn());
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      bar.remove();
      ring.remove();
    };
  }, [pathname]);

  return null;
}
