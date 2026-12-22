import { useEffect, useState } from 'react';

/* Loopsii loader: mint full-screen, hairline cross lines through a
   centred square frame with crop-marks + α glyph, handwritten %
   counter bottom-centre. Once per session, ≤1.6s, reduced-motion safe. */
export function Preloader() {
  const [gone, setGone] = useState(() => {
    try {
      return sessionStorage.getItem('akontidou-loaded') === '1'
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch { return false; }
  });
  const [leaving, setLeaving] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (gone) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 1150));
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        try { sessionStorage.setItem('akontidou-loaded', '1'); } catch { /* noop */ }
        window.setTimeout(() => setGone(true), 550);
      }
    };
    raf = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(() => setGone(true), 2600);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(failsafe); };
  }, [gone]);

  if (gone) return null;
  return (
    <div className={`lx-loader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <span className="lx-loader__line lx-loader__line--h" />
      <span className="lx-loader__line lx-loader__line--v" />
      <span className="lx-loader__frame">
        <i className="lx-crop lx-crop--tl" /><i className="lx-crop lx-crop--tr" />
        <i className="lx-crop lx-crop--bl" /><i className="lx-crop lx-crop--br" />
        <img className="lx-loader__logo" src="/images/akontidou-logo.jpg" alt="" />
      </span>
      <p className="lx-loader__count">{String(count).padStart(3, '0')} %</p>
    </div>
  );
}
