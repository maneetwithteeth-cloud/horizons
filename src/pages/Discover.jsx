import { Head, Credit } from '../components.jsx'
import { topics } from '../data.js'
import { useNasaImage } from '../hooks.js'
const q = { galaxies: 'galaxy Hubble', stars: 'star cluster', blackholes: 'black hole', nebulae: 'nebula', exoplanets: 'exoplanet' }
function Topic({ t }) {
  const img = useNasaImage(q[t.id] || t.title)
  return <article className="card topic">{img && <figure className="pimg"><img src={img.large} alt={img.title} loading="lazy" onError={e => { if (e.currentTarget.src !== img.thumb) e.currentTarget.src = img.thumb }} /><Credit img={img} /></figure>}
    <h3>{t.title}</h3><p className="lead">{t.blurb}</p><p>{t.body}</p><p className="term"><b>{t.term[0]}</b> {t.term[1]}</p></article>
}
export default function Discover() {
  return <><Head kicker="Astronomy Discovery" title="Understand the Universe" sub="Short explanations with the key term in plain language." /><div className="grid2">{topics.map(t => <Topic key={t.id} t={t} />)}</div></>
}
