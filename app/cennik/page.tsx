import type { Metadata } from 'next';
import { PRICES } from '@/lib/data';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Cennik', description: 'Ceny wizyt, szczepień, RTG, zabiegów i dyżuru nocnego. Przy każdym zabiegu cenę słyszysz, zanim cokolwiek zrobimy.' };

export default function Prices() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Cennik</h1>
        <p className="lead">Przy każdym zabiegu cenę słyszysz, zanim cokolwiek zrobimy. Widełki zależą od wagi i tego, co znajdziemy w trakcie. Jeśli coś wyjdzie poza nie, dzwonimy z pytaniem.</p>
      </div></section>
      <section className="sec"><div className="wrap prices">
        {PRICES.map(([h, rows]) => (
          <div key={h} className="rv">
            <h2>{h}</h2>
            <ul className="price-list">{rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
          </div>
        ))}
        <p className="quiet rv">Jak wygląda każda z tych rzeczy krok po kroku, opisaliśmy w <a className="link" href={href('/procedury/')}>procedurach</a>.</p>
      </div></section>
    </>
  );
}
