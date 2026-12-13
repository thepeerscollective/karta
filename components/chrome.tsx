'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ADDRESS, MAIL, PHONE, PHONE_BYE, href, isNightHour, krakowNow, tel } from '@/lib/base';
import { WORD, WORD_VB } from '@/lib/logo';

const NAV: [string, string][] = [['/procedury/', 'Procedury'], ['/noc/', 'Dyżur nocny'], ['/pozegnanie/', 'Pożegnanie'], ['/zespol/', 'Zespół'], ['/cennik/', 'Cennik']];

export function Logo({ word = true }: { word?: boolean }) {
  return (
    <span className="logo">
      <img src={href('/img/logo-icon.svg')} alt="" width={44} height={50} />
      {word && <svg viewBox={WORD_VB} aria-hidden dangerouslySetInnerHTML={{ __html: WORD }} />}
    </span>
  );
}

/** Night is decided in <head> before paint; this keeps it right if the page stays open past 22:00 or 8:00. */
export function useNight() {
  const [n, setN] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(location.search).get('pora');
    const f = () => {
      const v = forced === 'noc' ? true : forced === 'dzien' ? false : isNightHour(krakowNow().h);
      document.documentElement.classList.toggle('noc', v); setN(v);
    };
    f(); const t = setInterval(f, 30000); return () => clearInterval(t);
  }, []);
  return n;
}

export function Header() {
  const path = usePathname() ?? '';
  const bye = path.startsWith('/pozegnanie');
  const night = useNight();
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle('bye', bye); document.documentElement.classList.toggle('nocp', path.startsWith('/noc')); setOpen(false); }, [bye, path]);
  return (
    <>
      <div className="top"><div className="wrap">
        {bye
          ? <a href={tel(PHONE_BYE)}>Telefon w sprawie pożegnania: {PHONE_BYE}. Odbiera zawsze ta sama osoba.</a>
          : night
            ? <><span className="dot" aria-hidden /><a href={tel(PHONE)}>Dyżur nocny do 8:00: {PHONE}</a><span className="hide-s">Zadzwoń z drogi, drzwi otwieramy po dzwonku.</span></>
            : <><span className="dot day" aria-hidden /><a href={tel(PHONE)}>Otwarte do 22:00, potem dyżur. {PHONE}</a><span className="hide-s">{ADDRESS}</span></>}
      </div></div>
      <header className={`nav${open ? ' open' : ''}`}><div className="wrap">
        <a href={href('/')} aria-label="Pod Lampą, strona główna"><Logo /></a>
        <nav aria-label="Główna"><ul>{NAV.map(([p, l]) => <li key={p}><a href={href(p)} aria-current={path.startsWith(p.slice(0, -1)) ? 'page' : undefined}>{l}</a></li>)}</ul></nav>
        <Lang />
        <a className="btn b-ink" href={href('/wizyta/')}>Umów wizytę</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </div></header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <div className="foot-grid">
        <div>
          <a href={href('/')} aria-label="Pod Lampą, strona główna"><Logo /></a>
          <p>{ADDRESS}<br />przychodnia codziennie 8:00–22:00<br />dyżur nocny 22:00–8:00<br /><a href={tel(PHONE)}>{PHONE}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
        </div>
        <ul><li><a href={href('/procedury/')}>Procedury</a></li><li><a href={href('/noc/')}>Dyżur nocny</a></li><li><a href={href('/cennik/')}>Cennik</a></li><li><a href={href('/wizyta/')}>Umów wizytę</a></li></ul>
        <ul><li><a href={href('/zespol/')}>Zespół</a></li><li><a href={href('/pozegnanie/')}>Pożegnanie</a></li><li><a href={href('/wizyta/#dojazd')}>Dojazd i parking</a></li><li><a href={href('/polityka-prywatnosci/')}>Polityka prywatności</a></li></ul>
      </div>
      <p className="foot-bottom">Wejście bez progów, osobna poczekalnia dla kotów, parking na podwórzu. © {new Date().getFullYear()}, koncept: peers collective</p>
    </div></footer>
  );
}

export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
