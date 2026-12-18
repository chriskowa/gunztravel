import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { INDEXABLE_ROUTES, BASE_URL } from '../src/data/routesInventory.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

function htmlFileForRoute(routePath) {
  if (routePath === '/') return path.join(DIST_DIR, 'index.html')
  if (routePath === '/404.html') return path.join(DIST_DIR, '404.html')
  const rel = routePath.replace(/^\/+/, '').replace(/\/+$/, '')
  return path.join(DIST_DIR, rel, 'index.html')
}

async function exists(p) {
  try {
    await fs.access(p)
    return true
  } catch {
    return false
  }
}

async function run() {
  const errors = []
  const warnings = []
  const seenTitles = new Map()
  const seenDescs = new Map()
  const seenCanonicals = new Set()

  // 1. Verify every indexable route HTML file in dist/
  for (const route of INDEXABLE_ROUTES) {
    const file = htmlFileForRoute(route.path)
    if (!(await exists(file))) {
      errors.push(`Missing prerendered file for ${route.path}: ${file}`)
      continue
    }

    const html = await fs.readFile(file, 'utf8')
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)
    const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i)
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    const serverRendered = html.includes('data-server-rendered="true"')

    const title = titleMatch?.[1]?.trim() || ''
    const desc = descMatch?.[1]?.trim() || ''
    const canonical = canonMatch?.[1]?.trim() || ''
    const robots = robotsMatch?.[1]?.trim() || ''
    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    const h1 = (h1Matches[0]?.[1] || '').replace(/<[^>]+>/g, '').trim()

    if (!serverRendered) errors.push(`${route.path}: Missing data-server-rendered="true" HTML snapshot`)
    if (!title) errors.push(`${route.path}: Empty <title>`)
    if (!desc) errors.push(`${route.path}: Empty meta description`)
    if (h1Matches.length !== 1) errors.push(`${route.path}: Expected exactly 1 <h1>, found ${h1Matches.length}`)
    if (!h1) errors.push(`${route.path}: Missing rendered <h1>`)
    if (/noindex/i.test(robots)) errors.push(`${route.path}: Unexpected noindex directive`)

    const expectedCanonical = `${BASE_URL}${route.path}`
    if (canonical !== expectedCanonical) {
      errors.push(`${route.path}: Canonical mismatch ("${canonical}" !== "${expectedCanonical}")`)
    }
    if (seenCanonicals.has(canonical)) {
      errors.push(`${route.path}: Duplicate canonical "${canonical}"`)
    }
    seenCanonicals.add(canonical)

    if (seenTitles.has(title)) {
      errors.push(`${route.path}: Duplicate <title> with ${seenTitles.get(title)} -> "${title}"`)
    }
    seenTitles.set(title, route.path)

    if (seenDescs.has(desc)) {
      warnings.push(`${route.path}: Duplicate description with ${seenDescs.get(desc)}`)
    }
    seenDescs.set(desc, route.path)

    // Verify JSON-LD scripts parse cleanly
    const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    if (!ldBlocks.length) {
      errors.push(`${route.path}: Missing JSON-LD structured data`)
    }
    for (const block of ldBlocks) {
      try {
        JSON.parse(block[1])
      } catch (e) {
        errors.push(`${route.path}: Invalid JSON-LD syntax (${e.message})`)
      }
    }

    // Verify local og:image and local img src assets exist in dist/
    const ogImg = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i)?.[1] || ''
    if (ogImg.startsWith(BASE_URL)) {
      const localRel = ogImg.slice(BASE_URL.length).replace(/^\/+/, '')
      if (!(await exists(path.join(DIST_DIR, localRel)))) {
        errors.push(`${route.path}: Broken local og:image asset -> /${localRel}`)
      }
    }

    // Verify wrong placeholder phone & review placeholders NEVER appear
    if (/6281232100060|0812-3210-0060/.test(html)) {
      errors.push(`${route.path}: Wrong legacy phone number detected in rendered HTML`)
    }
    if (/Tambahkan Google Review|Tambahkan review asli|Pelanggan Gunz Travel|Foto rute\/armada|Homepage ini dibuat/i.test(html)) {
      errors.push(`${route.path}: Placeholder text detected in rendered HTML`)
    }
    if (!html.includes('gtag/js?id=AW-16762703567')) {
      errors.push(`${route.path}: Missing Google Ads gtag.js script (AW-16762703567)`)
    }
    if (html.includes('GTM-K27KWHGZ')) {
      errors.push(`${route.path}: Broken 404 GTM container GTM-K27KWHGZ still present`)
    }
  }

  // 2. Verify dist/404.html
  const file404 = path.join(DIST_DIR, '404.html')
  if (!(await exists(file404))) {
    errors.push('Missing dist/404.html')
  } else {
    const html404 = await fs.readFile(file404, 'utf8')
    if (!/noindex/i.test(html404)) {
      errors.push('dist/404.html missing noindex meta tag')
    }
  }

  // 3. Verify sitemap.xml consistency with INDEXABLE_ROUTES
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml')
  if (!(await exists(sitemapPath))) {
    errors.push('Missing dist/sitemap.xml')
  } else {
    const xml = await fs.readFile(sitemapPath, 'utf8')
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())
    const expectedLocs = INDEXABLE_ROUTES.map((r) => `${BASE_URL}${r.path}`)
    for (const loc of expectedLocs) {
      if (!locs.includes(loc)) errors.push(`Sitemap missing canonical URL: ${loc}`)
    }
    for (const loc of locs) {
      if (!expectedLocs.includes(loc)) errors.push(`Sitemap contains unconfigured URL: ${loc}`)
    }
  }

  // 4. Verify robots.txt and .htaccess
  if (!(await exists(path.join(DIST_DIR, 'robots.txt')))) {
    errors.push('Missing dist/robots.txt')
  }
  const htaccessPath = path.join(DIST_DIR, '.htaccess')
  if (!(await exists(htaccessPath))) {
    errors.push('Missing dist/.htaccess')
  } else {
    const ht = await fs.readFile(htaccessPath, 'utf8')
    if (!ht.includes('ErrorDocument 404 /404.html')) errors.push('.htaccess missing ErrorDocument 404 /404.html')
    if (!ht.includes('no-cache, must-revalidate')) errors.push('.htaccess missing no-cache HTML directive')
  }

  console.log(`[verify:seo] Checked ${INDEXABLE_ROUTES.length} indexable routes + 404.html + sitemap.xml + robots.txt + .htaccess`)
  if (warnings.length) {
    console.warn(`[verify:seo] Warnings (${warnings.length}):`)
    warnings.forEach((w) => console.warn(`  WARN ${w}`))
  }
  if (errors.length) {
    console.error(`[verify:seo] FAILED (${errors.length} errors):`)
    errors.forEach((e) => console.error(`  ERR  ${e}`))
    process.exit(1)
  }

  console.log('[verify:seo] ALL SEO & PRERENDER CHECKS PASSED.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
