import { useState } from 'react'
import { Head } from '../components.jsx'
import { bodies, extras, moon, AU } from '../data.js'
import { EARTH_KM, WALK_MS, fmtNum, fmtLen, fmtTime, compareLen } from '../scale.js'
const PRESETS = [['Marble', 1.6], ['Golf ball', 4.27], ['Tennis ball', 6.7], ['Basketball', 24]] // approximate real diameters in cm
const MIN = 0.1, MAX = 1000
export default function Scale() {
  const [val, setVal] = useState('1.6'), cm = parseFloat(val), ok = Number.isFinite(cm) && cm >= MIN && cm <= MAX
  const f = ok ? (cm / 100) / EARTH_KM : 0 // metres in the model per real km
  const m = km => km * f, sun = bodies[0], earth = bodies[3], jup = bodies[5]
  const moonDist = m(moon.distKm), moonDia = m(2 * moon.radius), sunDist = m(AU), nepDist = m(bodies[8].au * AU), proxDist = m(extras[0].au * AU)
  const preset = PRESETS.find(p => Math.abs(p[1] - cm) < 1e-9)
  // To-scale Earth–Moon strip (shapes only; labels are real text below so they stay readable on phones)
  const sx = 940 / moon.distKm, er = 6371 * sx, mr = moon.radius * sx
  const rows = [...bodies.map(b => ({ name: b.name, size: m(2 * b.radius), dist: b.au ? m(b.au * AU) : null })), { name: 'Proxima Centauri', size: null, dist: proxDist }]
  return <><Head kicker="Cosmic Scale Simulator" title="Shrink the Universe" sub="Choose an everyday object for Earth, then see how big and how far everything else becomes." />
    <div className="card">
      <div className="chips" role="group" aria-label="Earth is the size of">{PRESETS.map(([n, c]) => <button key={n} className={'chip' + (preset && preset[0] === n ? ' on' : '')} aria-pressed={preset?.[0] === n} onClick={() => setVal(String(c))}>{n} · {c} cm</button>)}</div>
      <label className="sizein">Or type Earth’s model size (cm)<input type="number" inputMode="decimal" min={MIN} max={MAX} step="0.1" value={val} onChange={e => setVal(e.target.value)} aria-invalid={!ok} aria-describedby="scale-err" /></label>
      <p id="scale-err" className={ok ? 'muted' : 'err'} role={ok ? undefined : 'alert'}>{ok ? `Earth’s diameter (${fmtNum(EARTH_KM, 0)} km) becomes ${fmtLen(cm / 100)}.` : `Enter a size between ${MIN} and ${fmtNum(MAX, 0)} cm.`}</p>
    </div>
    {ok ? <>
      <section className="card scalecard"><span className="kicker">Earth and the Moon, to scale</span>
        <h2>The Moon would be {fmtLen(moonDist)} away</h2>
        <p>Earth is {fmtLen(cm / 100)} wide and the Moon {fmtLen(moonDia)}. That distance is {compareLen(moonDist) || 'tiny'}. The gap is about {fmtNum(moon.distKm / EARTH_KM, 0)} Earth-widths.</p>
        <svg className="strip" viewBox="0 0 1000 50" role="img" aria-label="Earth and the Moon drawn to scale">
          <defs><radialGradient id="se" cx="35%" cy="35%"><stop offset="0" stopColor="#bcd6ff" /><stop offset=".5" stopColor={earth.color} /><stop offset="1" stopColor="#05060c" /></radialGradient>
            <radialGradient id="sm" cx="35%" cy="35%"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#b9b9b9" /><stop offset="1" stopColor="#333" /></radialGradient></defs>
          <line x1={30 + er} y1="25" x2={970 - mr} y2="25" stroke="rgba(255,255,255,.28)" strokeDasharray="4 7" />
          <circle cx="30" cy="25" r={er} fill="url(#se)" /><circle cx="970" cy="25" r={Math.max(mr, .8)} fill="url(#sm)" /></svg>
        <div className="stripkey"><span>Earth · {fmtLen(cm / 100)}</span><span>{fmtLen(moonDist)}</span><span>Moon · {fmtLen(moonDia)}</span></div>
      </section>
      <section className="stats" aria-label="Highlights at this scale">
        {[['Sun', `${fmtLen(m(2 * sun.radius))} wide`, `${fmtLen(sunDist)} from Earth, ${compareLen(sunDist)}`],
          ['Jupiter', `${fmtLen(m(2 * jup.radius))} wide`, `${fmtNum(jup.radius / earth.radius, 1)}× Earth’s width`],
          ['Neptune', `${fmtLen(nepDist)} from the Sun`, `Walking it at 5 km/h takes about ${fmtTime(nepDist / WALK_MS)}`],
          ['Nearest star', `${fmtLen(proxDist)} away`, compareLen(proxDist)]].map(([k, v, s]) => <div key={k} className="stat"><span className="kicker">{k}</span><strong>{v}</strong><small>{s}</small></div>)}</section>
      <section className="card stack"><span className="kicker">The whole Solar System at this scale</span>
        <table><thead><tr><th>Body</th><th>Size across</th><th>Distance from Sun</th><th>Walking time</th></tr></thead><tbody>
          {rows.map(r => <tr key={r.name}><th>{r.name}</th><td data-label="Size across">{r.size == null ? '—' : fmtLen(r.size)}</td><td data-label="From the Sun">{r.dist == null ? '—' : fmtLen(r.dist)}</td><td data-label="Walking time">{r.dist == null ? '—' : fmtTime(r.dist / WALK_MS)}</td></tr>)}</tbody></table></section>
    </> : <div className="state">Enter a valid size above to see the model.</div>}
    <section className="card"><span className="kicker">Planet sizes, to scale</span>
      <div className="sizes" role="img" aria-label="Planets drawn at their true relative sizes">{bodies.slice(1).map(b => <figure key={b.id}><span className="orb" style={{ width: `calc(var(--J) * ${(b.radius / jup.radius).toFixed(4)})`, background: `radial-gradient(circle at 35% 35%, #fff 0, ${b.color} 18%, ${b.color} 70%, #05060c 100%)` }} /><figcaption>{b.name}<small>{fmtNum(2 * b.radius, 0)} km</small></figcaption></figure>)}</div>
      <p className="note">The Sun (not shown) is {fmtNum(sun.radius / jup.radius, 1)} times wider than Jupiter. Sizes use NASA mean radii.</p></section>
    <p className="note">Distances use each body’s average distance from the Sun, so real separations vary as planets orbit. Everyday references are approximate: ruler 30 cm, football pitch 105 m, Eiffel Tower 330 m, Burj Khalifa 828 m, Mount Everest 8,849 m, marathon 42.195 km, Earth’s circumference 40,075 km. Marble, golf, tennis and basketball sizes are typical diameters.</p></>
}
