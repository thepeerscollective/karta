'use client';
import { useEffect, useState } from 'react';
import { TRIAGE } from '@/lib/data';
import { PHONE, isNightHour, krakowNow, tel } from '@/lib/base';

/** "What do you see?": pick a symptom, get go-now / tomorrow / watch. */
export function Triage() {
  const [sel, setSel] = useState<number | null>(null);
  const v = sel === null ? null : TRIAGE[sel];
  return (
    <div className="triage">
      <div className="tr-list" role="group" aria-label="Objawy">
        {TRIAGE.map(([s], i) => <button key={s} type="button" aria-pressed={sel === i} onClick={() => setSel(i)}>{s}</button>)}
      </div>
      <div className={`tr-out ${v ? 's-' + v[1] : ''}`} aria-live="polite">
        {v ? <>
          <p className="tr-k">{v[1] === 'now' ? 'Jedź teraz' : v[1] === 'today' ? 'Rano' : 'Obserwuj'}</p>
          <p className="tr-v">{v[2]}</p>
          <a className={`btn ${v[1] === 'now' ? 'b-amber' : 'b-line'}`} href={tel(PHONE)}>{v[1] === 'now' ? `Dzwonię: ${PHONE}` : 'Wolę zadzwonić i zapytać'}</a>
        </> : <>
          <p className="tr-v">Wybierz, co widzisz. Powiemy, czy jechać od razu.</p>
          <p className="tr-small">To nie zastępuje rozmowy z lekarzem. Jeśli masz wątpliwość, po prostu dzwoń.</p>
        </>}
      </div>
    </div>
  );
}

/** Kraków time and what that means right now. */
export function NowLine() {
  const [t, setT] = useState<{ hm: string; n: boolean } | null>(null);
  useEffect(() => {
    const f = () => { const k = krakowNow(); const q = new URLSearchParams(location.search).get('pora'); setT({ hm: k.hm, n: q === 'noc' ? true : q === 'dzien' ? false : isNightHour(k.h) }); };
    f(); const i = setInterval(f, 30000); return () => clearInterval(i);
  }, []);
  if (!t) return <p className="now">&nbsp;</p>;
  return <p className="now"><span className="dot" aria-hidden />W Krakowie jest {t.hm}. {t.n ? 'Dyżur nocny trwa, lekarz jest na miejscu.' : 'Przychodnia jest otwarta, dyżur nocny zaczyna się o 22:00.'}</p>;
}
