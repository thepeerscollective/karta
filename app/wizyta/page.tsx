import type { Metadata } from 'next';
import Booking from '@/components/Booking';
import Img from '@/components/Img';
import { ADDRESS, MAIL, PHONE, tel } from '@/lib/base';

export const metadata: Metadata = { title: 'Umów wizytę', description: 'Umów wizytę w klinice Pod Lampą na Podgórzu. Przychodnia codziennie 8–22, dyżur nocny 22–8.' };

export default function Visit() {
  return (
    <>
      <section className="page-head"><div className="wrap ph-in">
        <h1>Umów wizytę</h1>
        <p className="lead">Wybierasz dzień i godzinę, recepcja potwierdza SMS-em. Na dyżur nocny nie trzeba się umawiać, wystarczy zadzwonić.</p>
      </div></section>
      <section className="sec"><div className="wrap visit-in">
        <Booking />
        <aside className="visit-side" id="dojazd">
          <h2>Dojazd</h2>
          <dl className="facts">
            <dt>Adres</dt><dd>{ADDRESS}</dd>
            <dt>Przychodnia</dt><dd>codziennie 8:00–22:00</dd>
            <dt>Dyżur nocny</dt><dd>22:00–8:00, dzwonek po prawej</dd>
            <dt>Parking</dt><dd>od podwórza, sześć miejsc dla pacjentów</dd>
            <dt>Telefon</dt><dd><a href={tel(PHONE)}>{PHONE}</a></dd>
            <dt>Mail</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd>
          </dl>
          <figure><Img n="koty" alt="Mała poczekalnia dla kotów z wysokimi półkami i drapakiem" ratio="4/5" /><figcaption>Poczekalnia dla kotów ma osobne wejście od bramy.</figcaption></figure>
        </aside>
      </div></section>
    </>
  );
}
