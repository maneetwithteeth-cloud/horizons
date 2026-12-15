import { useState, useRef, useLayoutEffect } from 'react'
import { Icon } from './icons.jsx'
import { AU, MOONS_AS_OF } from './data.js'
const n0 = v => v.toLocaleString(undefined, { maximumFractionDigits: 0 }), n1 = v => v.toLocaleString(undefined, { maximumFractionDigits: 1 })
const W = 300, M = 24
// Floating info card for a body picked in the hero. On desktop it takes the first corner that covers neither the Sun nor the
// selected body; on phones it spans the hero's width at the top or bottom, whichever keeps both visible.
export default function PlanetPanel({ body: b, anchor: a, onClose, onExplore }) {
  const ref = useRef(null), [H, setH] = useState(300), [i, setI] = useState(0), isSun = b.id === 'sun', narrow = a.w < 760
  useLayoutEffect(() => { if (ref.current) setH(ref.current.offsetHeight) }, [i, a.w]) // place using the panel's real height
  const sx = a.w * (narrow ? .62 : .74), sy = a.h * (narrow ? .7 : .56), sr = Math.min(a.w, a.h) * (narrow ? .06 : .075) * 1.7
  const hits = (x, y, cx, cy, r) => cx > x - r && cx < x + W + r && cy > y - r && cy < y + H + r
  const spots = [[a.w - M - W, M], [a.w - M - W, a.h - M - H], [a.w - 2 * M - 2 * W, M], [a.w - 2 * M - 2 * W, a.h - M - H], [M, M]]
  const [x, y] = spots.find(([x, y]) => x >= 0 && y >= 0 && !hits(x, y, sx, sy, sr) && !hits(x, y, a.x, a.y, a.rr + 10)) || spots[0]
  // Phones: the panel spans the full width, so only choose top or bottom of the hero (whichever leaves the Sun and the body visible).
  const mobile = typeof matchMedia !== 'undefined' && matchMedia('(max-width:860px)').matches
  const topOk = a.y - a.rr - 6 > 12 + H && sy - sr > 12 + H, botOk = a.y + a.rr + 6 < a.h - 12 - H && sy + sr < a.h - 12 - H
  const atBottom = mobile && !topOk && botOk
  const rows = [
    [isSun ? 'From Earth' : 'From Sun', `${b.au || 1} AU · ${n1((b.au || 1) * AU / 1e6)} M km`],
    ['Diameter', `${n0(2 * b.radius)} km`],
    [isSun ? 'Planets' : `Moons · ${MOONS_AS_OF}`, isSun ? '8 orbit it' : String(b.moons)]]
  return <aside className="pp" role="dialog" aria-label={`${b.name} details`} data-ax={Math.round(a.x)} data-ay={Math.round(a.y)} ref={ref} style={{ '--px': x + 'px', '--py': y + 'px', '--mt': atBottom ? 'auto' : '12px', '--mb': atBottom ? '12px' : 'auto' }}>
    <button className="pp-x" onClick={onClose} aria-label="Close panel"><Icon n="x" size={18} /></button>
    <span className="kicker">{b.type}</span><h3>{b.name}</h3>
    <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <p className="pp-fact" aria-live="polite">{b.facts[i]}</p>
    <div className="pp-actions"><button className="pp-next" onClick={() => setI((i + 1) % b.facts.length)}>Next fact {i + 1}/{b.facts.length}</button>
      <button className="btn primary" onClick={() => onExplore(b.id)} aria-label={`Explore ${b.name}`}>Explore <Icon n="arrow" /></button></div>
  </aside>
}
