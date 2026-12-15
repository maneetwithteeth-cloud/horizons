import { useState } from 'react'
import { Head, Icon } from '../components.jsx'
import { bodies, extras, AU, LY, C, VOYAGER } from '../data.js'
const all = [...bodies, ...extras], fmt = n => n >= 1e6 || (n < 0.01 && n > 0) ? n.toExponential(3) : n.toLocaleString(undefined, { maximumFractionDigits: 3 })
const time = s => s < 90 ? `${s.toFixed(1)} seconds` : s < 5400 ? `${(s / 60).toFixed(1)} minutes` : s < 172800 ? `${(s / 3600).toFixed(1)} hours` : s < 6.3e7 ? `${(s / 86400).toFixed(1)} days` : `${(s / 3.156e7).toLocaleString(undefined, { maximumFractionDigits: 0 })} years`
export default function Distance() {
  const [a, setA] = useState('earth'), [b, setB] = useState('mars')
  const A = all.find(x => x.id === a), B = all.find(x => x.id === b)
  const min = Math.abs(A.au - B.au), max = A.au + B.au, same = a === b
  const row = au => ({ au, km: au * AU, ly: au * AU / LY })
  const hi = row(max), lo = row(min), lightS = lo.km / C, flyS = lo.km / VOYAGER
  const Sel = ({ v, set, l }) => <label>{l}<select value={v} onChange={e => set(e.target.value)}>{all.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
  return <><Head kicker="Cosmic Distance Calculator" title="How far apart?" sub="Choose two bodies. Distances are computed from each body’s average distance from the Sun." />
    <div className="card calc"><div className="row"><Sel v={a} set={setA} l="From" /><button className="btn" onClick={() => { setA(b); setB(a) }}><Icon n="swap" /> Swap</button><Sel v={b} set={setB} l="To" /></div>
      {same ? <p className="state">Choose two different bodies.</p> : <>
        <table><thead><tr><th></th><th>Kilometres</th><th>AU</th><th>Light-years</th></tr></thead><tbody>
          {[['Closest (same side of Sun)', lo], ['Farthest (opposite sides)', hi]].map(([n, r]) => <tr key={n}><th>{n}</th><td data-label="Kilometres">{fmt(r.km)}</td><td data-label="AU">{fmt(r.au)}</td><td data-label="Light-years">{r.ly < 1e-4 ? '< 0.0001' : fmt(r.ly)}</td></tr>)}</tbody></table>
        <p><strong>What this means:</strong> {A.name} and {B.name} orbit the Sun at average distances of {fmt(A.au)} AU and {fmt(B.au)} AU. Treating orbits as circles in one plane, their separation ranges between those two values as they move around their orbits.</p>
        <p><strong>Scale:</strong> Light needs about <b>{time(lightS)}</b> to cross the closest distance. A spacecraft at Voyager 1’s speed (~{VOYAGER} km/s) would need about <b>{time(flyS)}</b>.</p></>}
      <p className="note">Note: planets move, and real orbits are slightly elliptical and tilted, so the true distance changes constantly. These are idealised bounds from average orbit sizes, not live measurements. 1 AU = 149,597,870.7 km; 1 light-year = 9.4607×10¹² km. Proxima Centauri uses its distance from the Sun (4.2465 ly).</p></div></>
}
