import { href } from '@/lib/base';

export default function NotFound() {
  return (
    <section className="page-head"><div className="wrap narrow">
      <h1>Pod tą lampą nic nie ma.</h1>
      <p className="lead">Może adres ma literówkę. Wróć na stronę główną albo zadzwoń, jeśli to pilne.</p>
      <div className="row"><a className="btn b-ink" href={href('/')}>Strona główna</a></div>
    </div></section>
  );
}
