import type { Metadata } from 'next';
import Img from '@/components/Img';
import { TEAM } from '@/lib/data';
import { MAIL } from '@/lib/base';

export const metadata: Metadata = { title: 'Zespół', description: 'Lekarze i recepcja Pod Lampą: choroby wewnętrzne, chirurgia, stomatologia, zwierzęta egzotyczne i dyżur nocny.' };

export default function Team() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Zespół</h1>
        <p className="lead">Pięć osób, które zobaczysz przy stole albo usłyszysz w telefonie o trzeciej w nocy.</p>
      </div></section>
      <section className="sec"><div className="wrap">
        <ul className="wall big">
          {TEAM.map(t => (
            <li key={t.name}>
              <span className="clip" aria-hidden />
              <Img n={t.img} alt={t.alt} ratio="4/5" />
              <p className="wall-tag"><b>{t.name}</b><span>{t.role}</span></p>
              <p className="wall-line">{t.line}</p>
            </li>
          ))}
        </ul>
      </div></section>
      <section className="sec soft"><div className="wrap team-more">
        <div className="rv"><h2>Szukamy technika na noce</h2><p className="lead">Dwa dyżury nocne w tygodniu, praca z dr. Markiem. Napisz kilka zdań o sobie na <a className="link" href={`mailto:${MAIL}`}>{MAIL}</a>.</p></div>
        <div className="rv"><Img n="z-kuba2" alt="Lekarz siedzi na podłodze z trzema szczeniakami" ratio="4/5" /></div>
      </div></section>
    </>
  );
}
