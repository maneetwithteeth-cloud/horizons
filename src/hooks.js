import { useState, useEffect } from 'react'
import { searchImages } from './nasa.js'
export function useFavs() {
  const [favs, setFavs] = useState(() => { try { return JSON.parse(localStorage.getItem('horizons-favs')) || [] } catch { return [] } })
  useEffect(() => { try { localStorage.setItem('horizons-favs', JSON.stringify(favs)) } catch {} }, [favs])
  const toggle = it => setFavs(f => f.some(x => x.id === it.id) ? f.filter(x => x.id !== it.id) : [it, ...f])
  return { favs, toggle, has: id => favs.some(x => x.id === id) }
}
export function useAsync(fn, deps) {
  const [s, setS] = useState({ status: 'loading' })
  const [n, setN] = useState(0)
  useEffect(() => {
    const ac = new AbortController(); setS({ status: 'loading' })
    fn(ac.signal).then(data => setS({ status: 'ok', data })).catch(e => e.name !== 'AbortError' && setS({ status: 'error', error: e.message === 'Failed to fetch' ? 'Network error: could not reach NASA.' : e.message }))
    return () => ac.abort()
  }, [...deps, n])
  return [s, () => setN(x => x + 1)]
}
// Fetches one real NASA image for a query (cached). Returns null until loaded or if unavailable.
const imgCache = new Map()
export function useNasaImage(q) {
  const [img, setImg] = useState(imgCache.get(q) || null)
  useEffect(() => {
    if (imgCache.has(q)) { setImg(imgCache.get(q)); return }
    setImg(null); const ac = new AbortController(), key = q.split(' ')[0].toLowerCase()
    searchImages(q, ac.signal).then(r => { const it = r.find(i => i.title?.toLowerCase().includes(key)) || r[0] || null; imgCache.set(q, it); setImg(it) }).catch(() => {})
    return () => ac.abort()
  }, [q])
  return img
}
