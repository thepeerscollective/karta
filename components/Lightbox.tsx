'use client';
import { useEffect, useRef, useState } from 'react';
import { FILMS } from '@/lib/data';
import { img } from '@/lib/base';

/** The hero: a film on a lightbox. The lamp (cursor or finger) shows the x-ray under the photo.
 *  Until someone touches it, the lamp drifts slowly so it's clear there is something to find. */
export default function Lightbox() {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const user = useRef(0);
  const f = FILMS[i];

  useEffect(() => {
    const el = box.current; if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const put = (x: number, y: number) => { el.style.setProperty('--x', `${x * 100}%`); el.style.setProperty('--y', `${y * 100}%`); };
    put(.5, .42);
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      if (performance.now() - user.current > 2500) {
        const s = (t - t0) / 1000;
        put(.5 + Math.sin(s * .45) * .2, .45 + Math.sin(s * .7 + 1) * .2);
      }
      raf = requestAnimationFrame(tick);
    };
    if (!still) raf = requestAnimationFrame(tick);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      user.current = performance.now();
      put(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move); };
  }, []);

  return (
    <div className="lb-wrap">
      <div className="lb-main">
        <div className="lb" ref={box}>
          <span className="clip l" aria-hidden /><span className="clip r" aria-hidden />
          <div className="film">
            {FILMS.map((x, k) => (
              <div key={x.id} className={`layer${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
                <img src={img(`f-${x.id}`)} alt={x.alt} loading={k === 0 ? 'eager' : 'lazy'} fetchPriority={k === 0 ? 'high' : undefined} />
                <img className="xr" src={img(`x-${x.id}`)} alt="" loading={k === 0 ? 'eager' : 'lazy'} />
              </div>
            ))}
            <span className="lamp" aria-hidden />
            <p className="tag" aria-hidden data-notr>R<br />{f.name.toUpperCase()}<br />POD LAMPĄ KRK</p>
          </div>
        </div>
        <p className="lb-note" aria-live="polite"><b>Na kliszy:</b> {f.note}</p>
      </div>
      <div className="films" role="group" aria-label="Klisze">
        {FILMS.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
            <img src={img(`x-${x.id}`)} alt="" loading="lazy" />
            <span><b>{x.name}</b>{x.who}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
