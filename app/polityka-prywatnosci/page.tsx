import type { Metadata } from 'next';
import { ADDRESS, MAIL } from '@/lib/base';

export const metadata: Metadata = { title: 'Polityka prywatności', description: 'Jakie dane zbieramy przy zapisie na wizytę i co z nimi robimy.' };

export default function Privacy() {
  return (
    <section className="page-head"><div className="wrap narrow legal">
      <h1>Polityka prywatności</h1>
      <p>Administratorem danych jest klinika weterynaryjna Pod Lampą, {ADDRESS}. W sprawie danych pisz na <a className="link" href={`mailto:${MAIL}`}>{MAIL}</a>.</p>
      <h2>Co zbieramy</h2>
      <p>Przy zapisie na wizytę: Twoje imię, numer telefonu, imię i gatunek zwierzęcia oraz to, co wpiszesz w uwagach. Nic więcej.</p>
      <h2>Po co</h2>
      <p>Żeby potwierdzić termin, przypomnieć o wizycie i zadzwonić po zabiegu. Nie wysyłamy reklam i nie przekazujemy danych nikomu poza systemem do SMS-ów.</p>
      <h2>Jak długo</h2>
      <p>Historię leczenia przechowujemy tak długo, jak wymagają przepisy o dokumentacji weterynaryjnej. Dane kontaktowe usuwamy na Twoją prośbę.</p>
      <h2>Ciasteczka</h2>
      <p>Strona zapamiętuje tylko wybrany język. Nie używamy analityki ani reklam.</p>
      <p className="quiet">To strona koncepcyjna, przygotowana przez Peers Collective.</p>
    </div></section>
  );
}
