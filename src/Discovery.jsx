import { useState } from 'react'
import { Icon } from './icons.jsx'
import { missions } from './data.js'
import { buildChallenges } from './scale.js'
const day = () => Math.floor(Date.now() / 864e5)
const CH = buildChallenges()
export function MissionCard() {
  const m = missions[day() % missions.length], yrs = Math.floor((Date.now() - Date.parse(m.date)) / (365.2425 * 864e5))
  return <article className="card mini"><span className="kicker">Mission of the day</span><h3>{m.name}</h3>
    <p className="meta">{m.dateLabel}{yrs > 0 ? ` · ${yrs} years ago` : ''}</p><p className="lead">{m.headline}</p>
    <ul>{m.facts.map(f => <li key={f}>{f}</li>)}</ul><a className="credit" href={m.url} target="_blank" rel="noreferrer">Source: NASA <Icon n="ext" size={12} /></a></article>
}
export function ChallengeCard() {
  const [idx, setIdx] = useState(day() % CH.length), [pick, setPick] = useState(null), c = CH[idx]
  const next = () => { setIdx((idx + 1) % CH.length); setPick(null) }
  return <article className="card mini"><span className="kicker">Cosmic scale challenge</span><h3>{c.q}</h3>
    <div className="opts" role="group" aria-label="Answer choices">{c.options.map((o, i) =>
      <button key={o} disabled={pick !== null} className={'opt' + (pick !== null && i === c.correct ? ' ok' : '') + (pick === i && i !== c.correct ? ' no' : '')} onClick={() => setPick(i)}>{o}</button>)}</div>
    <div aria-live="polite">{pick !== null && <><p className="res">{pick === c.correct ? 'Correct.' : 'Not quite.'} The answer is {c.options[c.correct].toLowerCase()}.</p><p className="muted">{c.explain}</p>
      <button className="btn" onClick={next}>Next challenge <Icon n="arrow" /></button></>}</div></article>
}
