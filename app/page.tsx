import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import Plan from '@/components/Plan';
import { PROCS, TEAM } from '@/lib/data';
import { PHONE, PHONE_BYE, href, tel } from '@/lib/base';

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <Lightbox />
        <div className="hero-text">
          <h1><span className="d">Każdego pacjenta oglądamy pod lampą.</span><span className="n">Jest noc, a lampa dalej się świeci.</span></h1>
          <p className="lead d">Klinika weterynaryjna na Podgórzu. Przesuń światło po kliszy: tak patrzymy na psy, koty, króliki i żółwie.</p>
          <p className="lead n">Przychodnia jest zamknięta, ale dyżur trwa do 8:00. Zadzwoń z drogi, przygotujemy stół i otworzymy drzwi.</p>
          <div className="row d"><a className="btn b-amber" href={href('/wizyta/')}>Umów wizytę</a><a className="link" href={tel(PHONE)}>Pilne? {PHONE}</a></div>
          <div className="row n"><a className="btn b-amber" href={tel(PHONE)}>Dzwonię na dyżur</a><a className="link" href={href('/noc/#co-widzisz')}>Sprawdź, czy jechać od razu</a></div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap owner">
        <div className="owner-head rv">
          <h2>Zostajesz przy stole.</h2>
          <p className="lead">Badamy przy Tobie, a nie na zapleczu. Jeśli trzeba na chwilę wyjść, na przykład przy zdjęciu RTG, mówimy dlaczego i na jak długo.</p>
        </div>
        <div className="owner-stage rv">
          <Img n="rece" alt="Opiekunka trzyma psa za łapę, lekarz tłumaczy coś obok" className="owner-big" />
          <div className="film-panel">
            <span className="clip l" aria-hidden /><span className="clip r" aria-hidden />
            <p className="fp-tag" aria-hidden data-notr>OPIEKUN</p>
            <ul className="lines">
              <li>Trzymasz go, jeśli tak mu lepiej. Możesz też stać z boku.</li>
              <li>Mówisz „stop” i robimy przerwę. Nikt nie przekonuje Cię, że to nic takiego.</li>
              <li>Cenę słyszysz, zanim cokolwiek zrobimy. Jeśli plan się zmienia, pytamy jeszcze raz.</li>
              <li>Wychodzisz z kartką: co znaleźliśmy, co dalej i kiedy kontrola.</li>
              <li>Po zabiegu to my dzwonimy pierwsi.</li>
            </ul>
          </div>
        </div>
      </div></section>

      <section className="sec soft"><div className="wrap procs-home">
        <div className="rv">
          <h2>Co się dzieje w gabinecie, minuta po minucie</h2>
          <p className="lead">Opisaliśmy najczęstsze procedury od wejścia do wyjścia: ile trwają, ile kosztują i gdzie wtedy jesteś Ty.</p>
          <Img n="waga" alt="Lekarka bada psa stojącego na wadze przykrytej kocykiem" ratio="4/5" className="hide-s" />
        </div>
        <ul className="proc-rows rv">
          {PROCS.map(p => (
            <li key={p.slug}><a href={href(`/procedury/#${p.slug}`)}><b>{p.name}</b><span>{p.time}</span><span>{p.price}</span><i aria-hidden>→</i></a></li>
          ))}
        </ul>
      </div></section>

      <section className="night-band"><Img n="noc-ulica" alt="Oświetlone okno kliniki w deszczową noc" className="nb-ph" /><div className="wrap nb-in rv">
        <h2>Po 22:00 dalej tu jesteśmy.</h2>
        <p className="lead">W nocy dyżur ma lekarz i technik. Drzwi są zamknięte, więc zadzwoń z drogi albo użyj dzwonka przy wejściu. Wizyta nocna kosztuje 260 zł.</p>
        <div className="row"><a className="btn b-amber" href={href('/noc/')}>Jak działa dyżur nocny</a><a className="link" href={tel(PHONE)}>{PHONE}</a></div>
      </div></section>

      <section className="sec bye-home"><div className="wrap bh">
        <Img n="kanapa" alt="Stary pies śpi z głową na dłoni opiekunki" ratio="3/2" className="rv" pos="50% 40%" />
        <div className="rv bh-text">
          <h2>Kiedy trzeba się pożegnać</h2>
          <p className="lead">Na pożegnanie jest osobny telefon, osobny pokój z wejściem od ogrodu i tyle czasu, ile potrzebujesz. Możemy też przyjechać do domu, na jego ulubione miejsce.</p>
          <p>Nie musisz niczego decydować przez telefon. Możesz po prostu zapytać.</p>
          <div className="row"><a className="btn b-line" href={href('/pozegnanie/')}>Jak to wygląda</a><a className="link" href={tel(PHONE_BYE)}>{PHONE_BYE}</a></div>
        </div>
      </div></section>

      <section className="sec soft"><div className="wrap">
        <div className="sec-head rv"><h2>Kto jest pod lampą</h2><a className="link" href={href('/zespol/')}>Cały zespół</a></div>
        <ul className="wall rv">
          {TEAM.map(t => <li key={t.name}><span className="clip" aria-hidden /><Img n={t.img} alt={t.alt} ratio="4/5" /><p className="wall-tag"><b>{t.name}</b><span>{t.role}</span></p></li>)}
        </ul>
      </div></section>

      <section className="sec"><div className="wrap visit">
        <Plan />
        <div className="rv">
          <h2>Rydlówka 20, Podgórze</h2>
          <p className="lead">Każde drzwi są do czegoś innego. Koty wchodzą bramą, na pożegnanie idzie się przez ogród, a w nocy dzwonisz przy głównym wejściu.</p>
          <dl className="facts">
            <dt>Przychodnia</dt><dd>codziennie 8:00–22:00</dd>
            <dt>Dyżur nocny</dt><dd>22:00–8:00, wejście po dzwonku</dd>
            <dt>Parking</dt><dd>na podwórzu, sześć miejsc dla pacjentów</dd>
            <dt>Wejście</dt><dd>bez progów i schodów</dd>
          </dl>
          <div className="row"><a className="btn b-ink" href={href('/wizyta/')}>Umów wizytę</a><a className="link" href={tel(PHONE)}>{PHONE}</a></div>
        </div>
      </div></section>
    </>
  );
}
