import type { Metadata } from 'next';
import Img from '@/components/Img';
import { NowLine, Triage } from '@/components/Night';
import { PHONE, tel } from '@/lib/base';

export const metadata: Metadata = { title: 'Dyżur nocny', description: 'Dyżur nocny 22:00–8:00, codziennie. Lekarz i technik na miejscu, wejście po dzwonku. Zadzwoń z drogi: +48 12 111 11 11.' };

const HOW: [string, string][] = [
  ['Dzwonisz z drogi', 'Zuza z recepcji pyta, co się stało, i mówi, czy jechać od razu. W tym czasie lekarz przygotowuje stół, tlen i kroplówkę.'],
  ['Dzwonisz do drzwi', 'W nocy drzwi są zamknięte, żeby w środku było bezpiecznie. Dzwonek jest po prawej, otwieramy od razu.'],
  ['Najpierw pacjent', 'Formalności załatwiamy, kiedy sytuacja jest opanowana. Nikt nie każe Ci wypełniać kartki, kiedy pies krwawi.'],
  ['Zostajesz albo jedziesz', 'Jeśli pacjent zostaje do rana, możesz posiedzieć przy nim na korytarzu. Jest fotel, koc i herbata. O 8:00 dzwonimy z wiadomością.'],
];

export default function Night() {
  return (
    <>
      <section className="page-head dark"><div className="wrap night-head">
        <div>
          <h1>Dyżur nocny, 22:00–8:00</h1>
          <p className="lead">Codziennie, także w święta. W nocy na miejscu jest lekarz i technik, a telefon odbiera ta sama osoba, która otworzy Ci drzwi.</p>
          <NowLine />
          <div className="row"><a className="btn b-amber" href={tel(PHONE)}>Dzwonię: {PHONE}</a></div>
        </div>
        <Img n="noc-wejscie" alt="Lekarka otwiera drzwi kliniki w nocy, opiekun wnosi psa owiniętego w koc" ratio="3/2" eager />
      </div></section>

      <section className="sec"><div className="wrap">
        <h2 className="rv">Jak to wygląda w nocy</h2>
        <ol className="how rv">{HOW.map(([h, p]) => <li key={h}><b>{h}</b><p>{p}</p></li>)}</ol>
      </div></section>

      <section className="sec soft" id="co-widzisz"><div className="wrap">
        <div className="sec-head rv"><h2>Co widzisz?</h2><p className="lead">Kilka sytuacji, w których ludzie dzwonią do nas najczęściej.</p></div>
        <div className="rv"><Triage /></div>
      </div></section>

      <section className="sec"><div className="wrap night-ph">
        <figure className="rv"><Img n="noc-korytarz" alt="Opiekun śpi na podłodze korytarza obok psa pod kocem" ratio="3/2" /><figcaption>Korytarz o czwartej rano. Kiedy ktoś chce zostać, zostaje.</figcaption></figure>
        <div className="rv">
          <h2>Ile to kosztuje</h2>
          <dl className="facts">
            <dt>Wizyta nocna</dt><dd>260 zł, w tym badanie</dd>
            <dt>Doba w szpitalu</dt><dd>180 zł plus leki</dd>
            <dt>Płatność</dt><dd>kartą, BLIK-iem albo przelewem w ciągu 7 dni, jeśli w nocy nie masz przy sobie portfela</dd>
          </dl>
          <Img n="noc-recepcja" alt="Recepcjonistka w nocy pije kawę za ladą" ratio="4/5" className="night-small" />
        </div>
      </div></section>
    </>
  );
}
