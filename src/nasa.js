const clean = (s = '') => s.replace(/<[^>]+>/g, '').trim()
export async function searchImages(q, signal) {
  const r = await fetch(`https://images-api.nasa.gov/search?media_type=image&page_size=24&q=${encodeURIComponent(q)}`, { signal })
  if (!r.ok) throw new Error(`NASA Image Library returned HTTP ${r.status}.`)
  const j = await r.json()
  return (j.collection?.items || []).map(it => {
    const d = it.data?.[0] || {}, thumb = it.links?.find(l => l.render === 'image')?.href
    return thumb && d.nasa_id ? { id: d.nasa_id, title: d.title, desc: clean(d.description), center: d.center, date: d.date_created, thumb,
      large: thumb.replace('~thumb', '~large'), url: `https://images.nasa.gov/details/${encodeURIComponent(d.nasa_id)}` } : null
  }).filter(Boolean)
}
