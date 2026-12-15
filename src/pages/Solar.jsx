import { useState, useEffect } from 'react'
import { SolarMap, Head, Credit } from '../components.jsx'
import { bodies, AU, MOONS_AS_OF } from '../data.js'
import { useNasaImage } from '../hooks.js'
export default function Solar() {
  const [id, setId] = useState(() => { try { const p = sessionStorage.getItem('horizons-pick'); return bodies.some(x => x.id === p) ? p : 'earth' } catch { return 'earth' } }), b = bodies.find(x => x.id === id)
  useEffect(() => { try { sessionStorage.removeItem('horizons-pick') } catch {} }, [])
  const img = useNasaImage(id === 'sun' ? 'Sun solar corona' : `${b.name} planet`)
  const rows = [['Type', b.type], ['Mean radius', `${b.radius.toLocaleString()} km`], ['Avg. distance from Sun', b.au ? `${b.au} AU (${(b.au * AU / 1e6).toLocaleString(undefined, { maximumFractionDigits: 1 })} million km)` : '—'],
    ['Orbital period', b.period], ['Rotation period', b.rotation], ['Temperature', b.temp],
    [b.id === 'sun' ? 'Composition' : 'Atmosphere', b.atmo], ['Known moons', b.id === 'sun' ? 'None (8 planets orbit it)' : String(b.moons)]]
  return <><Head kicker="Solar System Explorer" title="Select a world" sub="Choose a body on the diagram or from the list. Values come from NASA’s Planetary Fact Sheets." />
    <div className="split"><div><SolarMap selected={id} onSelect={setId} />
      <div className="chips" role="group" aria-label="Bodies">{bodies.map(x => <button key={x.id} className={'chip' + (x.id === id ? ' on' : '')} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}</button>)}</div></div>
      <article className="card panel" aria-live="polite">
        {img && <figure className="pimg"><img src={img.large} alt={img.title} loading="lazy" onError={e => { if (e.currentTarget.src !== img.thumb) e.currentTarget.src = img.thumb }} /><Credit img={img} /></figure>}
        <h2>{b.name}</h2><p>{b.desc}</p>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><h3>Interesting facts</h3><ul>{b.facts.map(f => <li key={f}>{f}</li>)}</ul>{b.moons > 0 && <p className="note">Moon counts change as new moons are confirmed (as of {MOONS_AS_OF}).</p>}</article></div></>
}
