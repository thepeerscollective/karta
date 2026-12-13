import type { Metadata } from 'next';
import Img from '@/components/Img';
import { PROCS } from '@/lib/data';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Procedury krok po kroku', description: 'Badanie, szczepienie, RTG, zęby, pazury i kastracja opisane minuta po minucie: ile trwają, ile kosztują i gdzie wtedy jest opiekun.' };

export default function Procedures() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Procedury krok po kroku</h1>
        <p className="lead">Od wejścia do wyjścia. Przy każdym kroku piszemy, gdzie wtedy jesteś Ty, bo to pytanie słyszymy najczęściej.</p>
      </div></section>
      <section className="sec procs"><div className="wrap procs-in">
        <nav className="procs-nav" aria-label="Procedury">
          <ul>{PROCS.map(p => <li key={p.slug}><a href={`#${p.slug}`}>{p.name}</a></li>)}</ul>
        </nav>
        <div>
          {PROCS.map(p => (
            <article key={p.slug} id={p.slug} className="proc rv">
              <header className="proc-head">
                <div>
                  <h2>{p.name}</h2>
                  <p className="lead">{p.lead}</p>
                  <dl className="proc-meta"><dt>Czas</dt><dd>{p.time}</dd><dt>Cena</dt><dd>{p.price}</dd></dl>
                </div>
                <Img n={p.img} alt={p.alt} ratio="4/3" />
              </header>
              <ol className="steps">
                {p.steps.map(s => (
                  <li key={s.t + s.what.slice(0, 12)}>
                    <span className="st-t">{s.t}</span>
                    <p>{s.what}</p>
                    <span className="st-you"><i aria-hidden />Ty: {s.you}</span>
                  </li>
                ))}
              </ol>
              <div className="proc-after">
                <p><b>Potem.</b> {p.after}</p>
                <a className="btn b-ink" href={href(`/wizyta/?zabieg=${p.slug}`)}>Umów termin</a>
              </div>
            </article>
          ))}
        </div>
      </div></section>
    </>
  );
}
