import { useRef, useEffect } from 'react'
// Cinematic, interactive Solar System on <canvas>: twinkling stars, pulsing Sun, tilted orbits, lit planets.
// Hover a body to pause it and see its name; click/tap selects it (selected/onSelect) and reports its position (onAnchor)
// so the page can show a floating info panel. A selected body stays still with a steady ring.
// Illustrative composition (not to scale). prefers-reduced-motion: one still frame, hover still works.
const PL = [ // id, orbit radius, size, colour, angular speed, start phase, rings
  ['mercury', .13, 2.4, '#b3a597', 1.0, .4], ['venus', .2, 4.4, '#e4c389', .7, 2.2], ['earth', .28, 4.8, '#4f8be6', .55, 4.1],
  ['mars', .36, 3.4, '#cf6a42', .42, 1.1], ['jupiter', .52, 13, '#d6aa7c', .24, 5.3], ['saturn', .68, 10.5, '#e4d09a', .17, 1.2, true],
  ['uranus', .82, 7, '#86d6de', .12, 1.9], ['neptune', .96, 6.8, '#4a69e0', .09, 2.7]]
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647 })()
const STARS = Array.from({ length: 260 }, () => ({ x: rnd(), y: rnd(), r: rnd() * 1.2 + .2, p: rnd() * 6.28, s: .4 + rnd() * 1.6, b: rnd() > .8 }))
const FONT = '"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace'
function shade(ctx, x, y, r, col, lx, ly) {
  const g = ctx.createRadialGradient(x + lx * r * .45, y + ly * r * .45, r * .08, x, y, r)
  g.addColorStop(0, '#fff'); g.addColorStop(.08, col); g.addColorStop(.7, col); g.addColorStop(1, '#05060c')
  const h = ctx.createRadialGradient(x, y, r * .9, x, y, r * 2.2) // atmospheric glow
  h.addColorStop(0, col + '55'); h.addColorStop(1, col + '00')
  ctx.fillStyle = h; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 6.283); ctx.fill()
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill()
  const n = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r) // night side
  n.addColorStop(0, 'rgba(3,4,8,0)'); n.addColorStop(.55, 'rgba(3,4,8,.15)'); n.addColorStop(1, 'rgba(3,4,8,.85)')
  ctx.fillStyle = n; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill()
}
export default function SpaceCanvas({ selected, onSelect, onAnchor }) {
  const ref = useRef(null), live = useRef({}), api = useRef({})
  live.current = { selected, onSelect, onAnchor }
  useEffect(() => {
    const cv = ref.current, host = cv.parentElement, ctx = cv.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0, h = 0, raf = 0, last = 0, t = 12, hover = null, hits = [], lastA = ''
    const ang = PL.map(p => p[5] + 12 * p[4] * .06)
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2), b = host.getBoundingClientRect(); w = b.width; h = b.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    const draw = () => {
      ctx.clearRect(0, 0, w, h); hits = []; const sel = live.current.selected
      const narrow = w < 760, sx = w * (narrow ? .62 : .74), sy = h * (narrow ? .7 : .56), base = Math.max(w, h) * .46, tilt = -.2, sr = Math.min(w, h) * (narrow ? .06 : .075), pulse = 1 + .035 * Math.sin(t * .7)
      for (const s of STARS) { ctx.globalAlpha = .25 + .75 * (.5 + .5 * Math.sin(t * s.s + s.p)); ctx.fillStyle = s.b ? '#a9c8ff' : '#fff'; ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 6.283); ctx.fill() }
      ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(190,215,255,.1)'
      const pos = PL.map((p, i) => { const rx = p[1] * base, ry = rx * .3, a = ang[i], ex = rx * Math.cos(a), ey = ry * Math.sin(a)
        ctx.beginPath(); ctx.ellipse(sx, sy, rx, ry, tilt, 0, 6.283); ctx.stroke()
        return { p, back: Math.sin(a) < 0, x: sx + ex * Math.cos(tilt) - ey * Math.sin(tilt), y: sy + ex * Math.sin(tilt) + ey * Math.cos(tilt), k: 1 + .3 * Math.sin(a) } })
      const planet = o => { const [id, , sz, col, , , ring] = o.p, r = sz * o.k * (Math.min(w, h) / 700 + .45), dx = sx - o.x, dy = sy - o.y, L = Math.hypot(dx, dy) || 1
        if (ring) { ctx.strokeStyle = 'rgba(228,208,154,.55)'; ctx.lineWidth = r * .28; ctx.beginPath(); ctx.ellipse(o.x, o.y, r * 2, r * .55, tilt, 0, 6.283); ctx.stroke() }
        shade(ctx, o.x, o.y, r, col, dx / L, dy / L)
        if (ring) { ctx.strokeStyle = 'rgba(228,208,154,.55)'; ctx.beginPath(); ctx.ellipse(o.x, o.y, r * 2, r * .55, tilt, 0, 3.1416); ctx.stroke() }
        ctx.lineWidth = 1; hits.push({ id, name: id, x: o.x, y: o.y, hr: Math.max(r * (ring ? 2.2 : 1.9), 16), rr: r * (ring ? 2.4 : 1.6) + 3 }) }
      pos.filter(o => o.back).forEach(planet)
      let g = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * .75); g.addColorStop(0, 'rgba(255,170,80,.28)'); g.addColorStop(.35, 'rgba(255,120,40,.07)'); g.addColorStop(1, 'rgba(255,100,30,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      g = ctx.createRadialGradient(sx, sy, sr * .6, sx, sy, sr * 4.2 * pulse); g.addColorStop(0, 'rgba(255,214,140,.85)'); g.addColorStop(.25, 'rgba(255,160,60,.28)'); g.addColorStop(1, 'rgba(255,120,30,0)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sr * 4.2 * pulse, 0, 6.283); ctx.fill()
      g = ctx.createLinearGradient(sx - base, sy, sx + base, sy); g.addColorStop(0, 'rgba(255,190,110,0)'); g.addColorStop(.5, `rgba(255,220,170,${.22 * pulse})`); g.addColorStop(1, 'rgba(255,190,110,0)')
      ctx.fillStyle = g; ctx.fillRect(sx - base, sy - 1, base * 2, 2)
      g = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * pulse); g.addColorStop(0, '#fffdf4'); g.addColorStop(.6, '#ffe7ad'); g.addColorStop(1, '#ffb44d')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sr * pulse, 0, 6.283); ctx.fill()
      hits.push({ id: 'sun', name: 'sun', x: sx, y: sy, hr: Math.max(sr * 1.8, 26), rr: sr * 1.5 })
      pos.filter(o => !o.back).forEach(planet)
      const hv = hits.find(o => o.id === hover && o.id !== sel) // hover ring + label
      if (hv) {
        ctx.strokeStyle = 'rgba(90,209,255,.9)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(hv.x, hv.y, hv.rr, 0, 6.283); ctx.stroke()
        const label = hv.name.toUpperCase(), sub = 'Click for details'; ctx.font = `500 11px ${FONT}`; const tw = Math.max(ctx.measureText(label).width, ctx.measureText(sub).width) + 24, th = 44
        let bx = hv.x + hv.rr + 10, by = hv.y - th - 4; if (bx + tw > w - 8) bx = hv.x - hv.rr - 10 - tw; if (by < 8) by = hv.y + hv.rr * .6
        ctx.fillStyle = 'rgba(3,4,8,.88)'; ctx.fillRect(bx, by, tw, th); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.strokeRect(bx + .5, by + .5, tw, th)
        ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ctx.fillText(label, bx + 12, by + 10); ctx.fillStyle = '#8b93a7'; ctx.font = `400 10px ${FONT}`; ctx.fillText(sub, bx + 12, by + 27)
      }
      const hs = sel && hits.find(o => o.id === sel) // selection: steady ring, and tell the page where the body is
      if (hs) {
        ctx.strokeStyle = '#5ad1ff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hs.x, hs.y, hs.rr, 0, 6.283); ctx.stroke()
        ctx.globalAlpha = .35; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(hs.x, hs.y, hs.rr + 6, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1
        const key = [sel, hs.x, hs.y, hs.rr, w, h].map(v => typeof v === 'number' ? Math.round(v) : v).join(',')
        if (key !== lastA) { lastA = key; live.current.onAnchor?.({ id: sel, x: hs.x, y: hs.y, rr: hs.rr, w, h }) }
      } else lastA = ''
    }
    const hitAt = (x, y) => { let best = null, bd = 9; for (const o of hits) { const d = Math.hypot(x - o.x, y - o.y) / o.hr; if (d <= 1 && d < bd) { best = o; bd = d } } return best }
    const pt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }
    const setHover = id => { if (id === hover) return; hover = id; host.style.cursor = id ? 'pointer' : ''; if (mq.matches) draw() }
    const onMove = e => { if (e.target.closest('a,button,.pp')) return setHover(null); const o = hitAt(...pt(e)); setHover(o ? o.id : null) }
    const onLeave = () => setHover(null)
    const onClick = e => { if (e.target.closest('a,button,.pp')) return; const o = hitAt(...pt(e)); live.current.onSelect?.(o ? o.id : null) }
    const loop = now => { const dt = Math.min((now - last) / 1000 || 0, .1); last = now; t = now / 1000
      PL.forEach((p, i) => { if (hover !== p[0] && live.current.selected !== p[0]) ang[i] += dt * p[4] * .06 }); draw(); raf = requestAnimationFrame(loop) }
    const start = () => { cancelAnimationFrame(raf); size(); lastA = ''; if (mq.matches) { t = 12; draw() } else { last = performance.now(); raf = requestAnimationFrame(loop) } }
    api.current.redraw = () => { if (mq.matches) draw() }
    start(); const ro = new ResizeObserver(start); ro.observe(host); mq.addEventListener('change', start)
    host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); host.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mq.removeEventListener('change', start); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); host.removeEventListener('click', onClick); host.style.cursor = '' }
  }, [])
  useEffect(() => { api.current.redraw?.() }, [selected])
  return <canvas ref={ref} className="space" aria-hidden="true" />
}
