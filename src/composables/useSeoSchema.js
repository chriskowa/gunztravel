import { BUSINESS_ENTITY } from '../data/businessEntity'

export function setJsonLd(id, data) {
  if (typeof document === 'undefined') return
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function removeJsonLd(id) {
  if (typeof document === 'undefined') return
  document.getElementById(id)?.remove()
}

export function setRobotsMeta(content = 'index, follow') {
  if (typeof document === 'undefined') return
  for (const name of ['robots', 'googlebot']) {
    let el = document.querySelector(`meta[name="${name}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute('name', name)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }
}

export function normalizeCanonicalPath(path = '/') {
  if (!path || path === '/') return '/'
  return path.endsWith('/') ? path : `${path}/`
}

export function buildWebPageSchema({ url, name, description, breadcrumbId }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': BUSINESS_ENTITY.ids.website },
    about: { '@id': BUSINESS_ENTITY.ids.organization },
    ...(breadcrumbId ? { breadcrumb: { '@id': breadcrumbId } } : {}),
  }
}

export function buildBreadcrumbSchema(items, breadcrumbId = null) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(breadcrumbId ? { '@id': breadcrumbId } : {}),
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
