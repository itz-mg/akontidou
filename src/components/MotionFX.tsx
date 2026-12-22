import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
ScrollTrigger.defaults({ pinType: 'fixed' });

/**
 * Motion layer — alive but STABLE (2026-12-22 bugfix).
 * Rules learned from the buggy version:
 * - No Lenis: it broke anchor jumps / window.scrollTo and fought the pin.
 * - No gsap.from() with immediateRender on scroll reveals: that hid every
 *   below-fold element (opacity 0 / clip 100%) up front, and when trigger
 *   positions went stale (lazy images, fonts, pin spacer) elements stayed
 *   invisible or popped in late. All reveals use fromTo + immediateRender:false
 *   + clearProps, so content is visible by default and only animates in.
 * - Round 3 (Manolis: animations removed = worse): colour morphs, hero
 *   fade, marquee velocity, spirograph rotation and header shrink are back,
 *   but ONLY as smooth reversible scrubs / transform-only — no steps.
 * - Pinning: pinType:'fixed' forced. A transformed ancestor (.page-enter)
 *   at mount made ScrollTrigger choose transform-pinning; the pinned
 *   journey's rect top was -3896px — it literally flew off screen.
 * - Hero image: ONE scrub tween owns its transform (scale 1.08->1.0 +
 *   parallax). Before, a load-in scale tween and the scrub tween fought
 *   over the same transform and scale stuck at 1.18, then jumped.
 * - Refresh after load + fonts + images so trigger positions are real.
 * Everything is skipped under prefers-reduced-motion.
 */
export function MotionFX() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const desktop = window.matchMedia('(min-width: 1001px)').matches;
    const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
    const qa = <T extends Element = HTMLElement>(s: string) =>
      gsap.utils.toArray<T>(s);

    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.innerHTML = '<span>OPEN</span>';
    if (fine) document.body.appendChild(ring);

    const cleanups: Array<() => void> = [];
    if (fine) {
      const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
      const ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
      const move = (e: MouseEvent) => { rx(e.clientX); ry(e.clientY); };
      const over = (e: MouseEvent) => {
        const elx = e.target as HTMLElement;
        const hit = elx.closest('a,button,.flip-card,.teacher-slide');
        ring.classList.toggle('is-hover', !!hit);
        const labelled = elx.closest('.flip-card,.programme-panel,.teacher-slide,.ticker');
        ring.classList.toggle('is-label', !!labelled);
        const span = ring.querySelector('span');
        if (span) span.textContent = elx.closest('.ticker') ? '→' : 'OPEN';
      };
      window.addEventListener('mousemove', move, { passive: true });
      window.addEventListener('mouseover', over, { passive: true });
      cleanups.push(() => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseover', over);
      });
    }

    /* Reveal helper: visible by default, animates once when reached,
       inline styles cleared afterwards so nothing can get stuck hidden. */
    const reveal = (
      targets: gsap.TweenTarget,
      from: gsap.TweenVars,
      trigger: Element | string,
      start = 'top 90%',
    ) => {
      const els = gsap.utils.toArray(targets as never) as HTMLElement[];
      if (!els.length) return;
      const trig = typeof trigger === 'string' ? q(trigger) : trigger;
      if (trig && trig.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      gsap.fromTo(els, from, {
        opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, skewY: 0,
        duration: 0.95, ease: 'power3.out', stagger: 0.1,
        immediateRender: false, clearProps: 'transform,opacity',
        scrollTrigger: { trigger, start, once: true, toggleActions: 'play none none none' },
      });
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(bar, { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
      ScrollTrigger.create({
        start: 80, end: 'max',
        toggleClass: { targets: document.body, className: 'is-scrolled' },
      });

      /* ---------- hero: kinetic letters (load-in only, no scroll fade) ---------- */
      if (q('.ssa-hero')) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.fromTo('.greeting-pill', { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, clearProps: 'transform,opacity' }, 0)
          .fromTo('.shout--hero .shout__char',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.04, clearProps: 'transform,opacity' }, 0.1)
          .fromTo('.ssa-hero__media', { clipPath: 'inset(0 0 100% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.out', clearProps: 'clipPath' }, 0.35)
          .fromTo('.orbit-badge', { scale: 0 },
            { scale: 1, duration: 0.8, ease: 'back.out(1.8)', clearProps: 'transform' }, 0.9)
          .fromTo('.float-chip', { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(2)', clearProps: 'opacity' }, 0.8);
        /* ONE scrub tween owns the hero image transform: continuous
           scale 1.08 -> 1.0 with parallax, no step, fully reversible. */
        gsap.fromTo('.ssa-hero__media > img',
          { scale: 1.08, yPercent: -3 },
          { scale: 1, yPercent: 3, ease: 'none',
            scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true } });
        /* gentle headline fade/drift on scroll (restored, subtle) */
        gsap.fromTo('.shout--hero, .ssa-hero__eyebrow, .greeting-pill',
          { opacity: 1, y: 0 },
          { opacity: 0.25, y: -36, ease: 'none', immediateRender: false,
            scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true } });
        qa('.float-chip').forEach((chip, i) => {
          gsap.to(chip, {
            y: i % 2 ? -10 : 10, duration: 2.4 + i * 0.3,
            yoyo: true, repeat: -1, ease: 'sine.inOut',
          });
        });
      }

      /* ---------- spirographs: slow, subtle rotation ---------- */
      qa<SVGSVGElement>('.spiro').forEach((spiro, i) => {
        gsap.fromTo(spiro, { rotate: i % 2 ? 45 : -45 }, {
          rotate: i % 2 ? -45 : 45, ease: 'none',
          scrollTrigger: { trigger: spiro, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        });
      });

      /* ---------- marquee ticker: loop + scroll-velocity boost ---------- */
      const track = q('.ticker__track');
      if (track) {
        track.style.animation = 'none';
        const marquee = gsap.fromTo(track, { xPercent: 0 }, {
          xPercent: -50, duration: 22, ease: 'none', repeat: -1,
        });
        ScrollTrigger.create({
          start: 0, end: 'max',
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 900);
            gsap.to(marquee, { timeScale: boost, duration: 0.3, overwrite: true,
              onComplete: () => gsap.to(marquee, { timeScale: 1, duration: 1.2 }) });
          },
        });
      }

      /* ---------- counters + stats ---------- */
      qa('.stat__num').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { n: target };
        el.textContent = String(target);
        ScrollTrigger.create({
          trigger: el, start: 'top 92%', once: true,
          onEnter: () => {
            obj.n = 0;
            gsap.to(obj, {
              n: target, duration: 1.4, ease: 'power3.out',
              onUpdate: () => { el.textContent = String(Math.round(obj.n)); },
            });
          },
        });
      });
      if (q('.stats-strip')) reveal('.stat', { y: 44, opacity: 0 }, '.stats-strip');

      /* ---------- story chapters ---------- */
      qa('.story-row').forEach((row) => {
        const photo = row.querySelector('.story-row__photo');
        if (photo) reveal(photo, { y: 50, opacity: 0 }, row, 'top 82%');
        const texts = row.querySelectorAll('.story-row__lead, .serif-payoff');
        if (texts.length) reveal(texts, { y: 44, opacity: 0 }, row, 'top 80%');
      });
      qa('.hl').forEach((hl) => {
        gsap.fromTo(hl, { backgroundSize: '0% 100%' }, {
          backgroundSize: '100% 100%', ease: 'none',
          scrollTrigger: { trigger: hl, start: 'top 92%', end: 'top 60%', scrub: true },
        });
      });

      /* ---------- section headlines ---------- */
      qa('.shout--section, .shout--panel').forEach((h) =>
        reveal(h, { y: 56, opacity: 0 }, h, 'top 92%'));

      /* ---------- journey: pinned horizontal (desktop), stable pin ---------- */
      const grid = q('.flip-grid');
      if (grid && desktop) {
        const distance = () => Math.max(0, grid.scrollWidth - window.innerWidth + 80);
        gsap.fromTo(grid, { x: 0 }, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: {
            trigger: '.journey', start: 'top top',
            end: () => `+=${distance()}`,
            pin: true, pinType: 'fixed', pinSpacing: true, scrub: 0.6,
            invalidateOnRefresh: true, anticipatePin: 1,
          },
        });
      } else if (grid) {
        reveal('.flip-card', { y: 56, opacity: 0 }, grid, 'top 88%');
      }

      /* ---------- subtle background colour morphs (scrub, reversible) ---------- */
      const morph = (sel: string, from: string, to: string) => {
        const el = q(sel); if (!el) return;
        gsap.fromTo(el, { backgroundColor: from }, {
          backgroundColor: to, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true },
        });
      };
      morph('.journey', '#f2f3ee', '#fdf0cf');
      morph('.teachers-ssa', '#f2f3ee', '#e2f5ec');
      morph('.signature', '#f2f3ee', '#fdeef6');
      morph('.values-ssa', '#ffffff', '#eef4fb');

      /* ---------- signature + trio ---------- */
      if (q('.signature__panel')) reveal('.signature__panel', { y: 60, opacity: 0 }, '.signature__panel', 'top 88%');
      if (q('.trio')) reveal('.trio__item', { y: 48, opacity: 0 }, '.trio', 'top 90%');

      /* ---------- programmes / teachers / values / moments ---------- */
      if (q('.programme-panels')) {
        reveal('.programme-panel', { y: 64, opacity: 0 }, '.programme-panels', 'top 88%');
      }
      /* teacher slides own their opacity via .is-centre CSS — never GSAP it */
      if (q('.teacher-slider')) reveal('.teacher-slider', { y: 48, opacity: 0 }, '.teacher-slider', 'top 92%');
      qa('.value-row').forEach((row) => reveal(row, { y: 48, opacity: 0 }, row, 'top 90%'));
      if (q('.moments-ssa')) reveal('.moments-ssa blockquote', { y: 48, opacity: 0 }, '.moments-ssa', 'top 90%');

      /* ---------- CTA ---------- */
      if (q('.cta-ssa')) reveal('.shout--cta .shout__line', { y: 52, opacity: 0 }, '.cta-ssa', 'top 78%');


      /* ---------- $1M art layer ---------- */
      // giant background words drift opposite scroll (scrub, reversible)
      qa('[data-bgword]').forEach((sec) => {
        const word = sec as HTMLElement;
        gsap.fromTo(word, { '--bgx': '0px' } as gsap.TweenVars, {
          '--bgx': '-120px', ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });
      // hero bg word + orbits parallax
      if (q('.hero-bgword')) {
        gsap.fromTo('.hero-bgword', { xPercent: -50, y: 0 }, {
          xPercent: -50, y: 90, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.ssa-hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }
      // manifesto: words light up as you scroll (scrub, reversible,
      // base opacity .22 in CSS so text is never fully hidden)
      const mwords = qa('.manifesto__line .mword');
      if (mwords.length) {
        gsap.fromTo(mwords, { opacity: 0.22 }, {
          opacity: 1, ease: 'none', stagger: 0.06, immediateRender: false,
          scrollTrigger: { trigger: '.manifesto', start: 'top 78%', end: 'center 42%', scrub: 0.6 },
        });
      }
      // chapter rail active state
      qa('[data-chapter]').forEach((link) => {
        const id = (link as HTMLAnchorElement).getAttribute('href') || '';
        const target = id ? document.querySelector(id) : null;
        if (!target) return;
        ScrollTrigger.create({
          trigger: target, start: 'top center', end: 'bottom center',
          toggleClass: { targets: link, className: 'is-active' },
        });
      });
      // footer giant rises in
      if (q('.footer-giant')) reveal('.footer-giant', { y: 70, opacity: 0 }, '.footer-giant', 'top 96%');

      /* ---------- inner pages ---------- */
      const pageH1 = q('.page-hero h1');
      if (pageH1) {
        gsap.fromTo(pageH1, { y: 44, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
      qa('.teacher-card,.pillar,.step,.audience,.faq-item').forEach((card) =>
        reveal(card, { y: 44, opacity: 0 }, card, 'top 94%'));
    });

    /* magnetic buttons (pointer only, small pull, always returns) */
    if (fine) {
      document.querySelectorAll<HTMLElement>('.btn-roll,.orbit-badge').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.22);
          yTo((e.clientY - r.top - r.height / 2) * 0.22);
        };
        const onLeave = () => { xTo(0); yTo(0); };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }


    /* hero mouse parallax (desktop fine pointer): chips/spiro/bgword layers */
    if (fine && document.querySelector('.ssa-hero')) {
      const layers = gsap.utils.toArray<HTMLElement>('.float-chip,.spiro--hero-left,.spiro--hero-right,.greeting-pill');
      const setters = layers.map((el, i) => ({
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
        depth: 8 + (i % 4) * 7,
      }));
      const onHeroMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        setters.forEach((s) => { s.x(nx * s.depth); s.y(ny * s.depth); });
      };
      window.addEventListener('mousemove', onHeroMove, { passive: true });
      cleanups.push(() => window.removeEventListener('mousemove', onHeroMove));
    }
    /* spotlight vars for shine cards */
    if (fine) {
      document.querySelectorAll<HTMLElement>('.programme-panel,.flip-card__front,.stat,.moments-ssa blockquote').forEach((el) => {
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
          el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
        };
        el.addEventListener('mousemove', onMove);
        cleanups.push(() => el.removeEventListener('mousemove', onMove));
      });
    }

    /* Refresh when layout is truly settled: fonts, images, full load.
       This is what keeps trigger positions (and the pin) honest. */
    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    const onLoad = () => scheduleRefresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(scheduleRefresh).catch(() => undefined);
    document.querySelectorAll('img').forEach((img) => {
      if (!img.complete) img.addEventListener('load', scheduleRefresh, { once: true });
    });
    const late = window.setTimeout(() => ScrollTrigger.refresh(), 1500);
    /* Failsafe sweep: any in-view element GSAP left at opacity 0 gets
       restored. Content must never disappear, whatever the trigger math. */
    const sweep = window.setInterval(() => {
      document.querySelectorAll<HTMLElement>('main [style*="opacity: 0"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
          gsap.to(el, { opacity: 1, y: 0, x: 0, duration: 0.4, clearProps: 'transform,opacity' });
        }
      });
    }, 900);

    return () => {
      window.clearTimeout(refreshTimer);
      window.clearTimeout(late);
      window.clearInterval(sweep);
      window.removeEventListener('load', onLoad);
      cleanups.forEach((fn) => fn());
      ctx.revert();
      /* ScrollTrigger revert/refresh restores the scroll position it
         recorded (bottom of previous page) — that was overriding the
         route-change scroll-to-top. Re-assert top here, before the next
         page's triggers record their position. */
      if (!window.location.hash) {
        const root = document.documentElement;
        const prev = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        root.style.scrollBehavior = prev;
      }
      bar.remove();
      ring.remove();
    };
  }, [pathname]);

  return null;
}
