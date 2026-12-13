import type { Metadata } from 'next';
import Img from '@/components/Img';
import { PHONE_BYE, tel } from '@/lib/base';
import { PRICES } from '@/lib/data';

export const metadata: Metadata = { title: 'Kiedy trzeba się pożegnać', description: 'Pożegnanie zwierzęcia spokojnie i bez pośpiechu: osobny pokój z wejściem od ogrodu, wizyta w domu, odcisk łapy i kremacja. Telefon: +48 12 111 11 12.' };

const QS = ['Czy nadal je to, co lubi?', 'Czy cieszy się, kiedy wracasz do domu?', 'Czy złych dni jest więcej niż dobrych?', 'Czy ból da się jeszcze opanować lekami?', 'Czy wstaje i załatwia się bez pomocy?'];
const HOW: [string, string][] = [
  ['Gdzie', 'W pokoju z kanapą i osobnym wejściem od ogrodu, więc nie trzeba przechodzić przez poczekalnię. Albo w domu, na jego ulubionym miejscu.'],
  ['Kiedy', 'O godzinie, którą wybierzesz, także wieczorem, kiedy przychodnia jest już cicha. Rezerwujemy na to cały czas, nikt nie czeka za drzwiami.'],
  ['Jak', 'Najpierw głęboka sedacja. Zwierzę zasypia spokojnie, na Twoich kolanach albo na swoim kocu. Potem drugi zastrzyk. Możesz być obok do końca albo wyjść wcześniej. Obie decyzje są dobre.'],
  ['Potem', 'Możesz zostać, ile potrzebujesz. Rachunek przyjdzie mailem kilka dni później, nie przy ladzie.'],
];

export default function Farewell() {
  const bye = PRICES.find(p => p[0] === 'Pożegnanie')![1];
  return (
    <div className="bye-page">
      <section className="page-head"><div className="wrap narrow">
        <h1>Kiedy trzeba się pożegnać</h1>
        <p className="lead">Ta strona jest napisana powoli. Jeśli ją czytasz, bo Twój pies albo kot jest stary lub bardzo chory, to bardzo nam przykro.</p>
        <p className="lead">Nie musisz niczego decydować dzisiaj. Możesz zadzwonić i po prostu porozmawiać z lekarzem.</p>
        <div className="row"><a className="btn b-ink" href={tel(PHONE_BYE)}>Chcę porozmawiać</a><span className="quiet">{PHONE_BYE}, odbiera zawsze ta sama osoba</span></div>
      </div></section>

      <div className="wrap rv"><Img n="dom" alt="Spokojny pokój z kanapą, lampą i widokiem na ogród" ratio="3/2" eager className="wide" /></div>

      <section className="sec"><div className="wrap narrow">
        <h2 className="rv">Skąd wiadomo, że to już</h2>
        <p className="lead rv">Nikt nie wie tego na pewno. Ale te pytania pomagają.</p>
        <ul className="qs rv">{QS.map(q => <li key={q}>{q}</li>)}</ul>
        <p className="rv">Dr Halina radzi: zapisuj w kalendarzu dobre i złe dni. Po dwóch tygodniach zobaczysz więcej niż my w gabinecie.</p>
      </div></section>

      <section className="sec soft"><div className="wrap narrow">
        <h2 className="rv">Jak to wygląda</h2>
        <dl className="bye-how">{HOW.map(([h, p]) => <div key={h} className="rv"><dt>{h}</dt><dd>{p}</dd></div>)}</dl>
      </div></section>

      <section className="sec"><div className="wrap bye-garden">
        <figure className="rv"><Img n="ogrod" alt="Ścieżka przez jesienny ogród do bocznego wejścia" ratio="3/2" /><figcaption>Do pokoju pożegnań wchodzi się od ogrodu.</figcaption></figure>
      </div></section>

      <section className="sec soft"><div className="wrap bye-after">
        <div className="rv"><Img n="lapka" alt="Odcisk łapy w glinie i lniany woreczek" ratio="1/1" /></div>
        <div className="rv">
          <h2>Pamiątka i kremacja</h2>
          <p>Odcisk łapy w glinie robimy zawsze. Możesz go zabrać od razu, odebrać później albo nie odbierać wcale.</p>
          <ul className="price-list">{bye.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
          <p className="quiet">Przy kremacji indywidualnej prochy wracają w urnie po około 7 dniach. Możemy przywieźć je do domu.</p>
        </div>
      </div></section>

      <section className="sec"><div className="wrap narrow">
        <h2 className="rv">Smutek po zwierzęciu to prawdziwy smutek</h2>
        <p className="lead rv">Raz w miesiącu psycholożka prowadzi u nas bezpłatne spotkanie dla opiekunów. Nie trzeba się zapisywać ani nic mówić. Można po prostu posiedzieć.</p>
        <p className="rv">Najbliższe: pierwszy czwartek miesiąca o 18:30, w pokoju od ogrodu.</p>
        <div className="row rv"><a className="btn b-line" href={tel(PHONE_BYE)}>Zadzwoń: {PHONE_BYE}</a></div>
      </div></section>
    </div>
  );
}
