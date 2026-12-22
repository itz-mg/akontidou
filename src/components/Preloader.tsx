import { useEffect, useState } from 'react';

/** Award-style preloader: greeting morph + counter + curtain lift.
 *  Once per session, max ~1.5s, never blocks reduced-motion users,
 *  and always removes itself (timeout failsafe). */
export function Preloader() {
  const [gone, setGone] = useState(() => {
    try {
      return sessionStorage.getItem('akontidou-loaded') === '1'
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch { return false; }
  });
  const [leaving, setLeaving] = useState(false);
  const [count, setCount] = useState(0);
  const words = ['γεια σου', 'hello', 'bonjour', 'ΑΚΟΝΤΙΔΟΥ'];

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
        window.setTimeout(() => setGone(true), 650);
      }
    };
    raf = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(() => setGone(true), 2600);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(failsafe); };
  }, [gone]);

  if (gone) return null;
  const word = words[Math.max(0, Math.min(words.length - 1, Math.floor(count / 28)))];
  return (
    <div className={`preloader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="preloader__spiro" />
      <p className="preloader__word" key={word}>{word}<span>.</span></p>
      <p className="preloader__sub">Σχολή Ξένων Γλωσσών · Παλαιό Φάληρο</p>
      <p className="preloader__count">{count}<small>%</small></p>
      <div className="preloader__bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
    </div>
  );
}
