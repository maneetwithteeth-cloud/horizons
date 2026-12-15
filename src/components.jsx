import { bodies } from './data.js'
import { Icon } from './icons.jsx'
export { Icon }
export const Status = ({ s, retry, empty }) => s.status === 'loading' ? <div className="state" role="status"><span className="spin" />Loading…</div>
  : s.status === 'error' ? <div className="state err" role="alert"><p><Icon n="alert" /> {s.error}</p>{retry && <button className="btn" onClick={retry}>Try again</button>}</div> : empty ? <div className="state">{empty}</div> : null
export const Head = ({ kicker, title, sub }) => <header className="head"><span className="kicker">{kicker}</span><h1>{title}</h1>{sub && <p>{sub}</p>}</header>
export const Credit = ({ img }) => img && <a className="credit" href={img.url} target="_blank" rel="noreferrer">NASA · {img.title} <Icon n="ext" size={12} /></a>
export function SolarMap({ selected, onSelect, compact }) {
  const step = compact ? 30 : 38, base = compact ? 32 : 50, size = (base + step * 8) * 2 + 20, c = size / 2
  const act = id => onSelect ? { tabIndex: 0, role: 'button', onClick: () => onSelect(id), onKeyDown: e => e.key === 'Enter' && onSelect(id), style: { cursor: 'pointer' } } : {}
  return <figure className="map"><svg viewBox={`0 0 ${size} ${size}`} role="group" aria-label="Illustrative Solar System diagram">
    <defs>{bodies.map(b => <radialGradient key={b.id} id={'g-' + b.id} cx="35%" cy="35%" r="75%"><stop offset="0" stopColor="#fff" /><stop offset=".15" stopColor={b.color} /><stop offset=".7" stopColor={b.color} /><stop offset="1" stopColor="#05060c" /></radialGradient>)}
      <radialGradient id="sunglow"><stop offset="0" stopColor="#ffb44d" stopOpacity=".55" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient></defs>
    {bodies.slice(1).map((b, i) => <circle key={b.id} cx={c} cy={c} r={base + step * i} className="orbit" />)}
    <circle cx={c} cy={c} r={compact ? 40 : 60} fill="url(#sunglow)" className="sunpulse" />
    <g aria-label="Sun" {...act('sun')}><circle cx={c} cy={c} r={compact ? 16 : 24} fill="url(#g-sun)" />{selected === 'sun' && <circle cx={c} cy={c} r={compact ? 21 : 31} className="ring" />}</g>
    {bodies.slice(1).map((b, i) => { const a = i * 2.3 + .6, r = base + step * i, x = c + r * Math.cos(a), y = c + r * Math.sin(a), pr = (b.radius > 20000 ? 9 : 5) * (compact ? .8 : 1.1)
      return <g key={b.id} aria-label={b.name} {...act(b.id)}><circle cx={x} cy={y} r={pr + 14} fill="transparent" /><circle cx={x} cy={y} r={pr} fill={`url(#g-${b.id})`} />
        {selected === b.id && <circle cx={x} cy={y} r={pr + 5} className="ring" />}{!compact && <text x={x} y={y + pr + 15} textAnchor="middle">{b.name.toUpperCase()}</text>}</g> })}
  </svg><figcaption>Illustrative diagram, not to scale. Sizes and spacing are exaggerated for clarity.</figcaption></figure>
}
