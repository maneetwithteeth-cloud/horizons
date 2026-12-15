import { bodies, AU, C, moon } from './data.js'
export const EARTH_KM = 2 * 6371.0 // Earth's mean diameter
export const WALK_MS = 5000 / 3600 // walking pace: 5 km/h in metres per second
export const fmtNum = (n, d = 1) => Number(n).toLocaleString(undefined, { maximumFractionDigits: d })
export function fmtLen(m) { // metres -> human-friendly length
  const cm = m * 100
  if (cm < 0.1) return `${fmtNum(cm * 10, 2)} mm`
  if (cm < 1) return `${fmtNum(cm * 10, 1)} mm`
  if (cm < 100) return `${fmtNum(cm, cm < 10 ? 2 : 1)} cm`
  if (m < 1000) return `${fmtNum(m, m < 10 ? 2 : m < 100 ? 1 : 0)} m`
  return `${fmtNum(m / 1000, m < 1e4 ? 2 : m < 1e5 ? 1 : 0)} km`
}
export function fmtTime(s) { // seconds -> human-friendly duration
  if (s < 10) return `${fmtNum(s, 1)} seconds`
  if (s < 90) return `${fmtNum(s, 0)} seconds`
  if (s < 5400) return `${fmtNum(s / 60, s < 600 ? 1 : 0)} minutes`
  if (s < 172800) return `${fmtNum(s / 3600, 1)} hours`
  if (s < 6.3e7) return `${fmtNum(s / 86400, 0)} days`
  return `${fmtNum(s / 3.156e7, 1)} years`
}
// Everyday length references (approximate, well-known values).
const REF = [[0.3, 'ruler lengths'], [105, 'football-pitch lengths'], [330, 'Eiffel Towers stacked'], [828, 'Burj Khalifas stacked'], [8849, 'Mount Everests stacked'], [42195, 'marathons'], [40075000, 'laps around the real Earth']]
export function compareLen(m) {
  let b = null; for (const r of REF) if (m >= r[0] * 0.8) b = r
  if (!b) return ''
  const x = m / b[0]; return `about ${fmtNum(x, x < 10 ? 1 : 0)} ${b[1]}`
}
// ---- Cosmic Scale Challenge: every answer is computed from the dataset, never hard-coded ----
const D = id => bodies.find(b => b.id === id)
const sf = n => { const p = 10 ** (Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p } // 2 significant figures
const mk = (id, q, value, mults, fmt, explain) => ({ id, q, options: mults.map(m => fmt(value * m)), correct: mults.indexOf(1), explain })
export function buildChallenges() {
  const sun = D('sun'), earth = D('earth'), nep = D('neptune'), jup = D('jupiter'), sunD = 2 * sun.radius
  const r1 = AU / sunD, v1 = 0.24 * r1, r2 = moon.distKm / EARTH_KM, v2 = 0.016 * r2, v3 = nep.au * AU / C, r4 = (jup.radius / earth.radius) ** 3, v5 = moon.distKm / C
  const len = x => `About ${fmtLen(x)}`, time = x => `About ${fmtTime(x)}`
  return [
    mk('sun-ball', 'If the Sun were a basketball (24 cm wide), how far away would Earth be?', v1, [1, 10, 100], len,
      `The Sun is ${fmtNum(sunD, 0)} km across and Earth orbits about ${fmtNum(AU, 0)} km away, roughly ${fmtNum(r1, 0)} Sun-widths. Scale a 24 cm Sun by that ratio and Earth sits ${fmtLen(v1)} away, only ${fmtLen(0.24 * EARTH_KM / sunD)} wide.`),
    mk('moon-marble', 'If Earth were a marble (1.6 cm wide), how far away would the Moon be?', v2, [0.1, 1, 10], len,
      `Earth is ${fmtNum(EARTH_KM, 0)} km across and the Moon orbits at an average ${fmtNum(moon.distKm, 0)} km, about ${fmtNum(r2, 1)} Earth-widths. With a 1.6 cm Earth, the Moon is ${fmtLen(v2)} away.`),
    mk('light-neptune', 'How long does sunlight take to reach Neptune?', v3, [0.01, 0.1, 1], time,
      `Neptune averages ${nep.au} AU, about ${fmtNum(nep.au * AU / 1e9, 2)} billion km, from the Sun. Light covers ${fmtNum(C, 0)} km every second, so the trip takes about ${fmtNum(v3, 0)} seconds, or ${fmtTime(v3)}.`),
    mk('jupiter-earths', 'About how many Earths could fit inside Jupiter, by volume?', r4, [0.1, 1, 10], x => `About ${fmtNum(sf(x), 0)}`,
      `Volume grows with the cube of the radius: (${fmtNum(jup.radius, 0)} km ÷ ${fmtNum(earth.radius, 0)} km)³ ≈ ${fmtNum(r4, 0)}. This compares volumes only; real spheres would leave gaps when packed.`),
    mk('light-moon', 'How long does light take to travel from Earth to the Moon?', v5, [1, 10, 100], time,
      `The Moon averages ${fmtNum(moon.distKm, 0)} km from Earth. At ${fmtNum(C, 0)} km per second, light needs about ${fmtNum(v5, 2)} seconds.`),
  ]
}
