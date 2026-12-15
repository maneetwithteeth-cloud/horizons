import { useState, useEffect } from 'react'
import { Icon, Credit } from './components.jsx'
import { Logo } from './icons.jsx'
import SpaceCanvas from './SpaceCanvas.jsx'
import PlanetPanel from './PlanetPanel.jsx'
import { MissionCard, ChallengeCard } from './Discovery.jsx'
import { bodies, dailyFacts } from './data.js'
import { useFavs, useNasaImage } from './hooks.js'
import Solar from './pages/Solar.jsx'
import Scale from './pages/Scale.jsx'
import Distance from './pages/Distance.jsx'
import Images from './pages/Images.jsx'
import Discover from './pages/Discover.jsx'
const HERO_QUERY = 'Milky Way' // real NASA photograph shown behind the animated Solar System
// [route, label, icon, short label for the mobile tab bar (if it gets a tab)]
const nav = [['home', 'Mission Control', 'home', 'Home'], ['solar', 'Solar System', 'solar', 'Solar'], ['scale', 'Cosmic Scale', 'scale', 'Scale'], ['distance', 'Distances', 'distance'], ['images', 'NASA Images', 'images', 'Images'], ['discover', 'Discover', 'discover']]
const useRoute = () => { const get = () => location.hash.slice(1) || 'home'; const [r, setR] = useState(get)
  useEffect(() => { const f = () => { setR(get()); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, []); return r }
function Home() {
  const bg = useNasaImage(HERO_QUERY), feat = useNasaImage('James Webb Space Telescope')
  const [sel, setSel] = useState(null), [anchor, setAnchor] = useState(null)
  const fact = dailyFacts[Math.floor(Date.now() / 864e5) % dailyFacts.length]
  useEffect(() => { const k = e => e.key === 'Escape' && setSel(null); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const select = id => { setSel(id); if (!id) setAnchor(null) }
  const explore = id => { try { sessionStorage.setItem('horizons-pick', id) } catch {} location.hash = 'solar' }
  const body = bodies.find(b => b.id === sel)
  const idx = [['solar', 'Solar System Explorer', 'Select any planet and read its data.'], ['scale', 'Cosmic Scale Simulator', 'Shrink the Solar System to everyday objects.'], ['distance', 'Distance Calculator', 'Compare distances in km, AU and light-years.'], ['images', 'NASA Image Explorer', 'Search NASA’s public image library.'], ['discover', 'Discovery', 'Galaxies, stars, black holes, nebulae, exoplanets.']]
  return <>
    <section className="hero">
      {bg && <img className="bgimg" src={bg.large} alt="" onError={e => e.currentTarget.remove()} />}
      <SpaceCanvas selected={sel} onSelect={select} onAnchor={setAnchor} /><div className="vig" />
      <div className="heroin"><span className="kicker">Interactive space exploration</span><h1 className="brand">Horizons</h1>
        <p>Tour the planets, measure the cosmos, search NASA’s image library.</p>
        <div className="row"><a className="btn primary" href="#solar">Enter the Solar System <Icon n="arrow" /></a><a className="btn" href="#images">NASA image library</a></div></div>
      {body && anchor && anchor.id === sel && <PlanetPanel key={sel} body={body} anchor={anchor} onClose={() => select(null)} onExplore={explore} />}
      {!sel && <p className="hint">Click or tap the Sun or a planet to explore it</p>}
      <div className="planetlist" role="group" aria-label="Choose the Sun or a planet">{bodies.map(b => <button key={b.id} onClick={() => select(b.id)} aria-pressed={sel === b.id}>{b.name}</button>)}</div>
      <div className="credit-wrap"><Credit img={bg} /></div>
    </section>
    <main id="main" className="wrap wide">
      <section className="index" aria-label="Features">{idx.map(([h, t, d], i) => <a key={h} href={'#' + h} className="irow"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p><Icon n="arrow" size={20} /></a>)}</section>
      <section className="grid2 discovery" aria-label="Daily discovery"><MissionCard /><ChallengeCard /></section>
      <section className="split2"><div><span className="kicker">Featured · NASA Image Library</span><h2>{feat ? feat.title : 'Explore NASA’s image library'}</h2>
        <p>{feat?.desc ? feat.desc.slice(0, 240) + (feat.desc.length > 240 ? '…' : '') : 'Search thousands of public astronomical photographs: nebulae, galaxies, planets and more.'}</p>
        <a className="btn" href="#images">Browse NASA images <Icon n="arrow" /></a></div>
        {feat && <figure className="featfig"><img className="featimg" src={feat.large} alt={feat.title} loading="lazy" onError={e => { if (e.currentTarget.src !== feat.thumb) e.currentTarget.src = feat.thumb }} /><Credit img={feat} /></figure>}</section>
      <section className="factbar"><span className="kicker">Daily space fact</span><p>{fact}</p></section>
    </main></>
}
export default function App() {
  const route = useRoute(), [open, setOpen] = useState(false), fav = useFavs()
  const [col, setCol] = useState(() => { try { return localStorage.getItem('horizons-side') === '1' } catch { return false } })
  useEffect(() => { try { localStorage.setItem('horizons-side', col ? '1' : '0') } catch {} }, [col])
  useEffect(() => { const k = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const page = { home: <Home />, solar: <Solar />, scale: <Scale />, distance: <Distance />, images: <Images fav={fav} />, discover: <Discover /> }[route] || <Home />
  const known = nav.some(n => n[0] === route), cur = k => route === k || (!known && k === 'home')
  return <div className={'shell' + (col ? ' collapsed' : '')}><a className="skip" href="#main">Skip to content</a>
    <header className="topbar"><a href="#home" className="logo"><Logo /> HORIZONS</a></header>
    {open && <div className="scrim" onClick={() => setOpen(false)} />}
    <aside className={'side' + (open ? ' open' : '')} aria-label="Primary">
      <a href="#home" className="logo"><Logo /><span className="lbl">HORIZONS</span></a>
      <nav><ul>{nav.map(([k, l, ic]) => <li key={k}><a href={'#' + k} data-tip={l} aria-label={l} aria-current={cur(k) ? 'page' : undefined} onClick={() => setOpen(false)}><Icon n={ic} size={20} /><span className="lbl">{l}</span></a></li>)}</ul></nav>
      <button className="collapse" onClick={() => setCol(!col)} data-tip={col ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!col} aria-label={col ? 'Expand sidebar' : 'Collapse sidebar'}><Icon n={col ? 'chevR' : 'chevL'} size={20} /><span className="lbl">Collapse</span></button>
    </aside>
    <div className="content">{route === 'home' || !known ? page : <main id="main" className="wrap">{page}</main>}
      <footer>HORIZONS · Data: NASA Planetary Fact Sheets, NASA Image and Video Library. Not affiliated with or endorsed by NASA.</footer></div>
    <nav className="tabbar" aria-label="Quick navigation">
      {nav.filter(n => n[3]).map(([k, , ic, s]) => <a key={k} href={'#' + k} aria-current={cur(k) ? 'page' : undefined} onClick={() => setOpen(false)}><Icon n={ic} size={22} /><span>{s}</span></a>)}
      <button className="tab-more" aria-expanded={open} aria-label="More sections" onClick={() => setOpen(!open)}><Icon n={open ? 'x' : 'more'} size={22} /><span>More</span></button>
    </nav></div>
}
