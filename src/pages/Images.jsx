import { useState, useEffect } from 'react'
import { Head, Status, Icon } from '../components.jsx'
import { searchImages } from '../nasa.js'
import { useAsync } from '../hooks.js'
const quick = ['Nebula', 'Galaxy', 'Black holes', 'Mars', 'Jupiter', 'James Webb', 'Deep space']
export default function Images({ fav }) {
  const [q, setQ] = useState('Nebula'), [text, setText] = useState('Nebula'), [sel, setSel] = useState(null), [saved, setSaved] = useState(false)
  const [s, retry] = useAsync(sig => searchImages(q, sig), [q])
  useEffect(() => { const k = e => e.key === 'Escape' && setSel(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const go = t => { setText(t); setQ(t.trim() || 'Nebula'); setSaved(false) }
  const items = saved ? fav.favs : s.status === 'ok' ? s.data : []
  return <><Head kicker="NASA Image Explorer" title="Search the sky" sub="Live results from NASA’s Image and Video Library." />
    <form className="row" onSubmit={e => { e.preventDefault(); go(text) }}><input value={text} onChange={e => setText(e.target.value)} aria-label="Search NASA images" placeholder="e.g. Orion Nebula" /><button className="btn primary">Search</button>
      <button type="button" className={'btn' + (saved ? ' on' : '')} onClick={() => setSaved(!saved)}><Icon n="star" /> Saved ({fav.favs.length})</button></form>
    <div className="chips">{quick.map(t => <button key={t} className="chip" onClick={() => go(t)}>{t}</button>)}</div>
    {!saved && <Status s={s} retry={retry} empty={s.status === 'ok' && !s.data.length && `No images found for “${q}”. Try a different term.`} />}
    {saved && !items.length && <div className="state">No saved images yet. Open an image and press Save.</div>}
    <div className="gallery">{items.map(it => <figure key={it.id} className="tile"><button onClick={() => setSel(it)} aria-label={`Open ${it.title}`}><img src={it.thumb} alt={it.title} loading="lazy" /></button><figcaption>{it.title}</figcaption></figure>)}</div>
    {sel && <div className="modal" role="dialog" aria-modal="true" aria-label={sel.title} onClick={() => setSel(null)}><div className="box" onClick={e => e.stopPropagation()}>
      <img src={sel.large} alt={sel.title} onError={e => { if (e.target.src !== sel.thumb) e.target.src = sel.thumb }} />
      <div className="info"><h3>{sel.title}</h3><p className="muted">{[sel.center && `NASA ${sel.center}`, sel.date?.slice(0, 10)].filter(Boolean).join(' · ')}</p>
        <p>{sel.desc ? (sel.desc.length > 600 ? sel.desc.slice(0, 600) + '…' : sel.desc) : 'No description available.'}</p>
        <div className="row"><a className="btn" href={sel.url} target="_blank" rel="noreferrer">Source: NASA <Icon n="ext" /></a><button className="btn" onClick={() => fav.toggle(sel)}><Icon n="star" fill={fav.has(sel.id)} /> {fav.has(sel.id) ? 'Saved' : 'Save'}</button><button className="btn" onClick={() => setSel(null)}>Close</button></div></div></div></div>}</>
}
