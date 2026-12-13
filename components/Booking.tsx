'use client';
import { useEffect, useMemo, useState } from 'react';
import { PROCS } from '@/lib/data';
import { DAY_FROM, NIGHT_FROM, PHONE, href, krakowNow, tel } from '@/lib/base';

const WHO = ['pies', 'kot', 'królik', 'inne zwierzę'];
const REASONS: [string, string, string][] = [
  ...PROCS.map(p => [p.slug, p.name, p.price] as [string, string, string]),
  ['kontrola', 'Wizyta kontrolna', '110 zł'],
];
const DW = ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'];
const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const label = (d: Date) => `${DW[d.getDay()]} ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
/** Same day always shows the same taken hours, so the schedule looks real and stays put. */
const taken = (day: string, h: string) => { let s = 0; for (const c of day + h) s = (s * 31 + c.charCodeAt(0)) % 997; return s % 3 === 0; };

export default function Booking() {
  const [who, setWho] = useState('');
  const [pet, setPet] = useState('');
  const [why, setWhy] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [ok, setOk] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [now, setNow] = useState<{ h: number; m: number } | null>(null);

  useEffect(() => {
    const z = new URLSearchParams(location.search).get('zabieg');
    if (z && REASONS.some(r => r[0] === z)) setWhy(z);
    setNow(krakowNow());
  }, []);

  const days = useMemo(() => {
    if (!now) return [];
    const out: Date[] = []; const d = new Date();
    if (now.h * 60 + now.m > (NIGHT_FROM - 1) * 60) d.setDate(d.getDate() + 1);
    for (let i = 0; out.length < 10; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
    return out;
  }, [now]);
  const hours = useMemo(() => {
    if (!day || !now) return [];
    const isToday = day === ymd(new Date());
    const out: { h: string; free: boolean }[] = [];
    for (let m = DAY_FROM * 60; m < NIGHT_FROM * 60; m += 30) {
      const h = `${Math.floor(m / 60)}:${m % 60 ? '30' : '00'}`;
      const past = isToday && m <= now.h * 60 + now.m + 60;
      if (!past) out.push({ h, free: !taken(day, h) });
    }
    return out;
  }, [day, now]);

  const phoneOk = phone.replace(/\D/g, '').length >= 9;
  const missing = [!who && 'kogo przyprowadzasz', !pet.trim() && 'imię zwierzaka', !why && 'po co przychodzisz', !(day && hour) && 'dzień i godzinę', !name.trim() && 'Twoje imię', !phoneOk && 'telefon', !ok && 'zgodę na kontakt'].filter(Boolean) as string[];
  const r = REASONS.find(x => x[0] === why);
  const d = days.find(x => ymd(x) === day);

  const submit = (e: React.FormEvent) => { e.preventDefault(); setTried(true); if (!missing.length) { setSent(true); scrollTo({ top: 0, behavior: 'smooth' }); } };

  if (sent) return (
    <div className="booked" aria-live="polite">
      <h2>Mamy to. Do zobaczenia, {pet.trim()}.</h2>
      <dl className="facts">
        <dt>Kto</dt><dd>{pet.trim()}, {who}</dd>
        <dt>Po co</dt><dd>{r?.[1]}, {r?.[2]}</dd>
        <dt>Kiedy</dt><dd>{d && label(d)}, {hour}</dd>
        <dt>Telefon</dt><dd>{phone}</dd>
      </dl>
      <p className="lead">Recepcja potwierdzi termin SMS-em w ciągu godziny. Jeśli piszesz w nocy, odpiszemy po 8:00.</p>
      {who === 'kot' && <p>Koty wchodzą bocznymi drzwiami, prosto do swojej poczekalni.</p>}
      {why && why !== 'kontrola' && <p><a className="link" href={href(`/procedury/#${why}`)}>Zobacz, jak to wygląda krok po kroku</a></p>}
      <div className="row"><button type="button" className="btn b-line" onClick={() => setSent(false)}>Zmień coś</button><a className="link" href={tel(PHONE)}>albo zadzwoń: {PHONE}</a></div>
    </div>
  );

  return (
    <form className="book" onSubmit={submit} noValidate>
      <fieldset><legend>Kogo przyprowadzasz?</legend>
        <div className="chips">{WHO.map(w => <button key={w} type="button" aria-pressed={who === w} onClick={() => setWho(w)}>{w}</button>)}</div>
        <label className="field"><span>Imię zwierzaka</span><input value={pet} onChange={e => setPet(e.target.value)} placeholder="np. Fasola" autoComplete="off" /></label>
      </fieldset>
      <fieldset><legend>Po co przychodzicie?</legend>
        <label className="field"><span>Powód wizyty</span>
          <select value={why} onChange={e => setWhy(e.target.value)} className={why ? '' : 'empty'}>
            <option value="" disabled>wybierz z listy</option>
            {REASONS.map(([s, n, p]) => <option key={s} value={s}>{n}, {p}</option>)}
          </select>
        </label>
        <p className="hint">Jeśli to coś pilnego, nie czekaj na termin: <a className="link" href={tel(PHONE)}>{PHONE}</a></p>
      </fieldset>
      <fieldset><legend>Kiedy?</legend>
        <div className="days">{days.map(x => <button key={ymd(x)} type="button" aria-pressed={day === ymd(x)} onClick={() => { setDay(ymd(x)); setHour(''); }}>{label(x)}</button>)}</div>
        {day
          ? <div className="hours">{hours.map(x => <button key={x.h} type="button" disabled={!x.free} aria-pressed={hour === x.h} onClick={() => setHour(x.h)}>{x.h}</button>)}</div>
          : <p className="hint">Najpierw wybierz dzień, pokażemy wolne godziny.</p>}
      </fieldset>
      <fieldset><legend>Jak się z Tobą skontaktować?</legend>
        <div className="two">
          <label className="field"><span>Imię</span><input value={name} onChange={e => setName(e.target.value)} placeholder="np. Ania" autoComplete="given-name" /></label>
          <label className="field"><span>Telefon</span><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="np. 600 100 200" inputMode="tel" autoComplete="tel" /></label>
        </div>
        <label className="field"><span>Coś, o czym warto wiedzieć (nieobowiązkowe)</span><textarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder="np. boi się wagi, gryzie przy uszach" /></label>
        <label className="check"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} /><span>Zgadzam się na kontakt w sprawie wizyty. Szczegóły w <a className="link" href={href('/polityka-prywatnosci/')}>polityce prywatności</a>.</span></label>
      </fieldset>
      {tried && missing.length > 0 && <p className="miss" role="alert">Brakuje jeszcze: {missing.join(', ')}.</p>}
      <div className="row"><button className="btn b-ink" type="submit">Wyślij zgłoszenie</button>{r && <span className="quiet">{r[1]}: {r[2]}</span>}</div>
    </form>
  );
}
