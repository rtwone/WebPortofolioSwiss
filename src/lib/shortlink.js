export function resolveLink(slug, links, loading, failed) {
  if (loading) return { state: 'loading' }
  if (failed) return { state: 'error' }
  const key = slug.trim().toLowerCase()
  const match = Array.isArray(links) && links.find(link =>
    link.slug?.trim().toLowerCase() === key && link.is_active !== false
  )
  if (!match?.target_url?.trim() || ['admin', 'projects', 'layanan'].includes(key)) {
    return { state: 'missing' }
  }
  const url = match.target_url.trim()
  return { state: 'ready', id: match.id || key, url: /^https?:\/\//i.test(url) ? url : 'https://' + url }
}
