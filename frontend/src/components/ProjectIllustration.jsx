const ink = '#101e2d'
const orange = '#ff9052'
const paper = 'var(--cover-bg)'

const art = {
  road: (
    <>
      <path fill={ink} d="M47 17h26l31 86H16z" />
      <path stroke={paper} strokeWidth="5" d="M60 24v8m0 12v13m0 16v21" />
      <path stroke={orange} strokeWidth="5" d="M23 19H11v13m86-13h12v13M11 87v14h13m85-14v14H96" />
      <path fill={orange} d="M69 76l6-6 9 1 6 8-7 5H71l-5-4z" />
    </>
  ),
  pulse: (
    <>
      <path fill={ink} d="M60 6C48 25 23 52 23 74a37 37 0 0 0 74 0C97 52 72 25 60 6Z"/>
      <path stroke={orange} strokeWidth="7" d="M8 69h33l9-15 13 31 10-22 5 6h34"/>
    </>
  ),
  tanks: (
    <>
      <path fill={ink} d="M16 29h71v62c0 21-71 21-71 0z"/>
      <ellipse cx="51.5" cy="29" rx="35.5" ry="15" fill={ink} stroke={paper} strokeWidth="5"/>
      <path stroke={paper} strokeWidth="4" d="M28 56h14m-14 12h9m-9 12h14"/>
      <circle cx="84" cy="76" r="28" fill={orange} stroke={paper} strokeWidth="5"/>
      <path stroke={ink} strokeWidth="5" d="M68 76a16 16 0 0 1 32 0M84 83l9-12"/>
    </>
  ),
  terminal: (
    <>
      <rect x="8" y="19" width="96" height="78" rx="12" fill={ink}/>
      <path stroke={paper} strokeWidth="6" d="M24 43l13 12-13 12m18 0h12"/>
      <path stroke={orange} strokeWidth="8" d="M76 74V62a13 13 0 0 1 26 0v12"/>
      <rect x="66" y="70" width="46" height="35" rx="7" fill={orange}/>
      <path stroke={ink} strokeWidth="6" d="M89 85v6"/>
    </>
  ),
  autograd: (
    <>
      <path stroke={ink} strokeWidth="6" d="M24 23l39 37-39 37m39-37h35"/>
      <path stroke={orange} strokeWidth="6" d="M101 41Q91 15 57 21l9-11M57 21l12 8"/>
      {[ [24,23], [24,97], [63,60], [100,60] ].map(([x,y]) =>
        <circle key={y+'-'+x} cx={x} cy={y} r="14" fill={x===63 ? orange : ink} stroke={paper} strokeWidth="4"/>
      )}
    </>
  ),
  weather: (
    <>
      <circle cx="77" cy="40" r="22" fill={orange}/>
      <path stroke={orange} strokeWidth="6" d="M77 5v4m35 31h-4M52 15l3 3m47-3-3 3m3 47-3-3"/>
      <path fill={ink} stroke={paper} strokeWidth="5" d="M29 99a22 22 0 0 1-3-44 30 30 0 0 1 58 6 19 19 0 0 1 0 38Z"/>
      <path stroke={paper} strokeWidth="5" d="M32 82h26m11 0h4"/>
    </>
  ),
  paint: (
    <>
      <path fill={ink} d="M59 11a49 49 0 1 0 0 98c23 0-2-26 20-26 49 0 33-72-20-72"/>
      {[[30,52],[48,33],[72,34],[40,80]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="7" fill={paper}/>
      )}
      <path fill={orange} stroke={paper} strokeWidth="3" d="M74 61l30-36q12-11 8 5L88 72zM71 65q-13-3-15 12l-5 9q27 7 33-11z"/>
    </>
  ),
  pravah: (
    <>
      <path fill={ink} d="M7 29l35-16 36 16 35-16v78l-35 16-36-16-35 16z"/>
      <path stroke={paper} strokeWidth="4" d="M42 13v78m36-62v78"/>
      <path stroke={orange} strokeWidth="9" d="M11 74C38 39 42 88 63 60s27 17 46-17"/>
    </>
  ),
}

export default function ProjectIllustration({ style }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" strokeLinejoin="round" strokeLinecap="round">
      {art[style]}
    </svg>
  )
}
