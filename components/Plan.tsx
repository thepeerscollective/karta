/** A drawn plan of the building: which door is for what. Not a city map, just the house. */
export default function Plan() {
  const t = { fontFamily: 'var(--mono)', fontSize: 16, letterSpacing: '.02em', fill: 'currentColor' } as const;
  const s = { fontFamily: 'var(--mono)', fontSize: 15, fill: 'var(--dim)' } as const;
  return (
    <figure className="plan">
      <svg viewBox="0 0 620 420" role="img" aria-label="Plan kliniki: wejście główne od ulicy, brama z boku prowadzi do poczekalni dla kotów, ogród z tyłu do pokoju pożegnań, parking na podwórzu">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* garden */}
          <path d="M20 24 H250 V118 H20 Z" strokeDasharray="3 5" opacity=".6" />
          <circle cx="60" cy="62" r="16" opacity=".5" /><circle cx="104" cy="80" r="12" opacity=".5" /><circle cx="210" cy="56" r="14" opacity=".5" />
          <path d="M150 118 C150 90 180 80 200 60" strokeDasharray="2 4" />
          {/* building */}
          <path d="M140 118 H460 V330 H310 M270 330 H140 V290 M140 250 V118" strokeWidth="2.5" />
          <path d="M140 200 H260 V118 M260 200 V330 M360 118 V250 H460 M260 250 H360" opacity=".7" />
          {/* courtyard + parking */}
          <path d="M480 118 H600 V330 H540 M500 330 H480 Z" strokeDasharray="3 5" opacity=".6" />
          {[0, 1, 2].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={494 + c * 52} y={136 + r * 56} width="40" height="44" opacity=".55" />))}
          {/* street */}
          <path d="M0 360 H620 M0 404 H620" opacity=".5" />
          {/* side gate path to the cat room */}
          <path d="M100 360 V270 H140" strokeDasharray="2 4" />
        </g>
        <circle cx="318" cy="330" r="6" fill="var(--amber)" />
        <circle cx="318" cy="330" r="14" fill="var(--amber)" opacity=".25" />
        <text x="290" y="390" {...t} textAnchor="middle">ul. Rydlówka 20</text>
        <text x="200" y="160" {...s} textAnchor="middle">pożegnania</text>
        <text x="200" y="270" {...s} textAnchor="middle">koty</text>
        <text x="310" y="170" {...s} textAnchor="middle">gabinety</text>
        <text x="410" y="290" {...s} textAnchor="middle">recepcja</text>
        <text x="540" y="320" {...s} textAnchor="middle">parking</text>
        <text x="30" y="16" {...t}>ogród: wejście do pokoju pożegnań</text>
        <text x="14" y="296" {...t}>brama:</text>
        <text x="14" y="316" {...t}>koty</text>
        <text x="332" y="352" {...t}>wejście, nocą dzwonek</text>
      </svg>
    </figure>
  );
}
